import {
  Injectable,
  ConflictException,
  UnauthorizedException,
  BadRequestException,
  NotFoundException,
  Logger,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../../database/prisma.service';
import { RedisService } from '../../cache/redis.service';
import { MailService } from '../mail/mail.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { validateSlug } from '@qrmenu/utils';
import { generateFamilyId, hashSHA256, generateRandomCode } from '@qrmenu/utils';
import { JwtPayload } from '@qrmenu/shared-types';

const BCRYPT_ROUNDS = 12;
const REFRESH_TOKEN_EXPIRY_DAYS = 7;
const PASSWORD_RESET_EXPIRY_HOURS = 1;
const EMAIL_VERIFY_EXPIRY_HOURS = 24;

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private redis: RedisService,
    private mail: MailService,
  ) {}

  async register(dto: RegisterDto) {
    // 1. Validate slug
    const slugValidation = validateSlug(dto.slug);
    if (!slugValidation.valid) {
      throw new BadRequestException(slugValidation.error);
    }

    // 2. Check email uniqueness
    const existingUser = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (existingUser) {
      throw new ConflictException('Bu email adresi zaten kayitli');
    }

    // 3. Check slug uniqueness
    const existingTenant = await this.prisma.tenant.findUnique({
      where: { slug: dto.slug },
    });
    if (existingTenant) {
      throw new ConflictException('Bu slug zaten kullaniliyor');
    }

    // 4. Create everything in a transaction
    const result = await this.prisma.$transaction(async (tx: any) => {
      // Create user
      const passwordHash = await bcrypt.hash(dto.password, BCRYPT_ROUNDS);
      const user = await tx.user.create({
        data: {
          email: dto.email,
          passwordHash,
          role: 'owner',
          firstName: dto.firstName,
          lastName: dto.lastName,
        },
      });

      // Create tenant
      const tenant = await tx.tenant.create({
        data: {
          name: dto.businessName,
          slug: dto.slug,
          subscriptionTier: 'basic',
          settings: { timezone: 'Europe/Istanbul', locale: 'tr', currency: 'TRY' },
        },
      });

      // Create user-tenant junction
      await tx.userTenant.create({
        data: {
          userId: user.id,
          tenantId: tenant.id,
          role: 'owner',
          isPrimary: true,
        },
      });

      // Create default business profile
      await tx.businessProfile.create({
        data: {
          tenantId: tenant.id,
          businessName: dto.businessName,
          currency: 'TRY',
          defaultLocale: 'tr',
        },
      });

      // Copy classic system template as the tenant's active template
      const systemTemplate = await tx.menuTemplate.findFirst({
        where: { isSystem: true, slug: 'classic' },
      });

      if (systemTemplate) {
        await tx.menuTemplate.create({
          data: {
            tenantId: tenant.id,
            name: systemTemplate.name,
            slug: systemTemplate.slug,
            config: systemTemplate.config as object,
            isActive: true,
            minPlan: 'basic',
          },
        });
      }

      return { user, tenant };
    });

    // 5. Generate tokens
    const tokens = await this.generateTokens(
      result.user.id,
      result.user.email,
      result.user.role,
      result.tenant.id,
      'owner',
      result.tenant.subscriptionTier,
    );

    this.logger.log(`New registration: ${dto.email} (tenant: ${dto.slug})`);

    return {
      ...tokens,
      user: {
        id: result.user.id,
        email: result.user.email,
        role: result.user.role,
        firstName: result.user.firstName,
        lastName: result.user.lastName,
      },
      tenant: {
        id: result.tenant.id,
        name: result.tenant.name,
        slug: result.tenant.slug,
        subscriptionTier: result.tenant.subscriptionTier,
      },
    };
  }

  async login(dto: LoginDto) {
    // 1. Find user
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email, deletedAt: null },
    });
    if (!user) {
      throw new UnauthorizedException('Email veya sifre hatali');
    }

    // 2. Verify password
    const isPasswordValid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Email veya sifre hatali');
    }

    // 3. Get primary tenant
    const userTenant = await this.prisma.userTenant.findFirst({
      where: { userId: user.id, isPrimary: true },
      include: { tenant: true },
    });
    if (!userTenant) {
      throw new UnauthorizedException('Hesabiniza bagli bir isletme bulunamadi');
    }

    // 4. Update last login
    await this.prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    // 5. Generate tokens
    const tokens = await this.generateTokens(
      user.id,
      user.email,
      user.role,
      userTenant.tenant.id,
      userTenant.role,
      userTenant.tenant.subscriptionTier,
    );

    return {
      ...tokens,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        firstName: user.firstName,
        lastName: user.lastName,
      },
      tenant: {
        id: userTenant.tenant.id,
        name: userTenant.tenant.name,
        slug: userTenant.tenant.slug,
        subscriptionTier: userTenant.tenant.subscriptionTier,
      },
    };
  }

  async refresh(refreshToken: string) {
    // 1. Hash the token to look it up
    const tokenHash = hashSHA256(refreshToken);

    // 2. Find token in DB
    const storedToken = await this.prisma.refreshToken.findUnique({
      where: { tokenHash },
      include: { user: true },
    });

    if (!storedToken) {
      throw new UnauthorizedException('Gecersiz refresh token');
    }

    // 3. Check if revoked (potential attack)
    if (storedToken.revokedAt) {
      // SECURITY: Token reuse detected - revoke entire family
      this.logger.warn(
        `Refresh token reuse detected for user ${storedToken.userId}, family ${storedToken.familyId}`,
      );
      await this.prisma.refreshToken.updateMany({
        where: { familyId: storedToken.familyId },
        data: { revokedAt: new Date() },
      });
      throw new UnauthorizedException('Guvenlik ihlali tespit edildi. Lutfen tekrar giris yapin.');
    }

    // 4. Check expiry
    if (storedToken.expiresAt < new Date()) {
      throw new UnauthorizedException('Refresh token suresi dolmus');
    }

    // 5. Revoke old token
    await this.prisma.refreshToken.update({
      where: { id: storedToken.id },
      data: { revokedAt: new Date() },
    });

    // 6. Get user's tenant
    const userTenant = await this.prisma.userTenant.findFirst({
      where: { userId: storedToken.userId, isPrimary: true },
      include: { tenant: true },
    });

    if (!userTenant) {
      throw new UnauthorizedException('Hesaba bagli isletme bulunamadi');
    }

    // 7. Generate new tokens (same family)
    const tokens = await this.generateTokens(
      storedToken.user.id,
      storedToken.user.email,
      storedToken.user.role,
      userTenant.tenant.id,
      userTenant.role,
      userTenant.tenant.subscriptionTier,
      storedToken.familyId,
    );

    return tokens;
  }

  async logout(refreshToken: string) {
    const tokenHash = hashSHA256(refreshToken);
    await this.prisma.refreshToken.updateMany({
      where: { tokenHash, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    return { message: 'Basariyla cikis yapildi' };
  }

  async getMe(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        role: true,
        firstName: true,
        lastName: true,
        isEmailVerified: true,
        createdAt: true,
        userTenants: {
          include: {
            tenant: {
              select: {
                id: true,
                name: true,
                slug: true,
                status: true,
                subscriptionTier: true,
              },
            },
          },
        },
      },
    });

    if (!user) {
      throw new UnauthorizedException('Kullanici bulunamadi');
    }

    return user;
  }

  private async generateTokens(
    userId: string,
    email: string,
    role: string,
    tenantId: string,
    tenantRole: string,
    tier: string,
    familyId?: string,
  ) {
    const payload: JwtPayload = {
      sub: userId,
      email,
      role,
      tenantId,
      tenantRole,
      tier,
    };

    const accessToken = this.jwtService.sign(payload);

    // Generate refresh token
    const refreshTokenValue = generateRandomCode(48);
    const tokenHash = hashSHA256(refreshTokenValue);
    const family = familyId || generateFamilyId();

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + REFRESH_TOKEN_EXPIRY_DAYS);

    await this.prisma.refreshToken.create({
      data: {
        userId,
        tokenHash,
        familyId: family,
        expiresAt,
      },
    });

    return { accessToken, refreshToken: refreshTokenValue };
  }

  // ============================================
  // Password Reset
  // ============================================

  async forgotPassword(email: string) {
    const user = await this.prisma.user.findUnique({
      where: { email, deletedAt: null },
    });

    // Always return success to prevent email enumeration
    if (!user) {
      return { message: 'Eger bu email kayitliysa, sifre sifirlama linki gonderildi' };
    }

    // Invalidate previous tokens
    await this.prisma.verificationToken.updateMany({
      where: { userId: user.id, type: 'password_reset', usedAt: null },
      data: { usedAt: new Date() },
    });

    // Create new token
    const token = generateRandomCode(48);
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + PASSWORD_RESET_EXPIRY_HOURS);

    await this.prisma.verificationToken.create({
      data: {
        userId: user.id,
        token,
        type: 'password_reset',
        expiresAt,
      },
    });

    await this.mail.sendPasswordReset(email, token);
    this.logger.log(`Password reset requested for: ${email}`);

    return { message: 'Eger bu email kayitliysa, sifre sifirlama linki gonderildi' };
  }

  async resetPassword(token: string, newPassword: string) {
    const verificationToken = await this.prisma.verificationToken.findUnique({
      where: { token },
      include: { user: true },
    });

    if (!verificationToken) {
      throw new BadRequestException('Gecersiz veya suresi dolmus link');
    }

    if (verificationToken.type !== 'password_reset') {
      throw new BadRequestException('Gecersiz token tipi');
    }

    if (verificationToken.usedAt) {
      throw new BadRequestException('Bu link zaten kullanilmis');
    }

    if (verificationToken.expiresAt < new Date()) {
      throw new BadRequestException('Bu linkin suresi dolmus');
    }

    // Update password and mark token as used
    const passwordHash = await bcrypt.hash(newPassword, BCRYPT_ROUNDS);

    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: verificationToken.userId },
        data: { passwordHash },
      }),
      this.prisma.verificationToken.update({
        where: { id: verificationToken.id },
        data: { usedAt: new Date() },
      }),
      // Revoke all refresh tokens for security
      this.prisma.refreshToken.updateMany({
        where: { userId: verificationToken.userId, revokedAt: null },
        data: { revokedAt: new Date() },
      }),
    ]);

    this.logger.log(`Password reset completed for user: ${verificationToken.userId}`);

    return { message: 'Sifreniz basariyla degistirildi' };
  }

  // ============================================
  // Email Verification
  // ============================================

  async sendEmailVerification(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('Kullanici bulunamadi');
    }

    if (user.isEmailVerified) {
      return { message: 'Email zaten dogrulanmis' };
    }

    // Invalidate previous tokens
    await this.prisma.verificationToken.updateMany({
      where: { userId, type: 'email_verify', usedAt: null },
      data: { usedAt: new Date() },
    });

    const token = generateRandomCode(48);
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + EMAIL_VERIFY_EXPIRY_HOURS);

    await this.prisma.verificationToken.create({
      data: {
        userId,
        token,
        type: 'email_verify',
        expiresAt,
      },
    });

    await this.mail.sendEmailVerification(user.email, token);
    this.logger.log(`Email verification sent to: ${user.email}`);

    return { message: 'Dogrulama emaili gonderildi' };
  }

  async verifyEmail(token: string) {
    const verificationToken = await this.prisma.verificationToken.findUnique({
      where: { token },
    });

    if (!verificationToken) {
      throw new BadRequestException('Gecersiz veya suresi dolmus link');
    }

    if (verificationToken.type !== 'email_verify') {
      throw new BadRequestException('Gecersiz token tipi');
    }

    if (verificationToken.usedAt) {
      throw new BadRequestException('Bu link zaten kullanilmis');
    }

    if (verificationToken.expiresAt < new Date()) {
      throw new BadRequestException('Bu linkin suresi dolmus');
    }

    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: verificationToken.userId },
        data: { isEmailVerified: true },
      }),
      this.prisma.verificationToken.update({
        where: { id: verificationToken.id },
        data: { usedAt: new Date() },
      }),
    ]);

    this.logger.log(`Email verified for user: ${verificationToken.userId}`);

    return { message: 'Email adresiniz basariyla dogrulandi' };
  }
}
