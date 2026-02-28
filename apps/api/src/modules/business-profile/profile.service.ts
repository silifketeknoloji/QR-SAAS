import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { RedisService } from '../../cache/redis.service';
import { CacheKeys, CacheTTL } from '../../common/constants/cache-keys';
import {
  UpdateProfileDto,
  UpdateOperatingHoursDto,
  UpdateSocialLinksDto,
} from './dto/update-profile.dto';

@Injectable()
export class ProfileService {
  constructor(
    private prisma: PrismaService,
    private redis: RedisService,
  ) {}

  async getProfile(tenantId: string) {
    const cacheKey = CacheKeys.PROFILE(tenantId);
    const cached = await this.redis.getJson(cacheKey);
    if (cached) return cached;

    const profile = await this.prisma.businessProfile.findUnique({
      where: { tenantId },
    });

    if (!profile) {
      throw new NotFoundException('Isletme profili bulunamadi');
    }

    await this.redis.setJson(cacheKey, profile, CacheTTL.PROFILE);
    return profile;
  }

  async updateProfile(tenantId: string, dto: UpdateProfileDto) {
    const profile = await this.prisma.businessProfile.update({
      where: { tenantId },
      data: {
        businessName: dto.businessName,
        description: dto.description,
        phone: dto.phone,
        email: dto.email,
        website: dto.website,
        address: dto.address as any,
        currency: dto.currency,
        defaultLocale: dto.defaultLocale,
        logoUrl: dto.logoUrl,
        coverImageUrl: dto.coverImageUrl,
      },
    });

    await this.redis.del(CacheKeys.PROFILE(tenantId));
    return profile;
  }

  async updateOperatingHours(tenantId: string, dto: UpdateOperatingHoursDto) {
    const profile = await this.prisma.businessProfile.update({
      where: { tenantId },
      data: { operatingHours: dto.hours as any },
    });

    await this.redis.del(CacheKeys.PROFILE(tenantId));
    return profile;
  }

  async updateSocialLinks(tenantId: string, dto: UpdateSocialLinksDto) {
    const profile = await this.prisma.businessProfile.update({
      where: { tenantId },
      data: { socialLinks: dto.links as any },
    });

    await this.redis.del(CacheKeys.PROFILE(tenantId));
    return profile;
  }
}
