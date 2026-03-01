import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { RedisService } from '../../cache/redis.service';
import { CacheKeys, CacheTTL } from '../../common/constants/cache-keys';

@Injectable()
export class PublicMenuService {
  constructor(
    private prisma: PrismaService,
    private redis: RedisService,
  ) {}

  private async resolveTenantId(slug: string): Promise<string> {
    const cacheKey = CacheKeys.TENANT_SLUG(slug);
    const cached = await this.redis.get(cacheKey);
    if (cached) return cached;

    const tenant = await this.prisma.tenant.findUnique({
      where: { slug },
      select: { id: true },
    });
    if (!tenant) throw new NotFoundException('Isletme bulunamadi');

    await this.redis.set(cacheKey, tenant.id, CacheTTL.TENANT_SLUG);
    return tenant.id;
  }

  async getFullMenu(slug: string) {
    const tenantId = await this.resolveTenantId(slug);
    const cacheKey = CacheKeys.MENU_FULL(tenantId);
    const cached = await this.redis.getJson(cacheKey);
    if (cached) return cached;

    const categories = await this.prisma.category.findMany({
      where: { tenantId, deletedAt: null, isVisible: true },
      orderBy: { sortOrder: 'asc' },
      include: {
        products: {
          where: { deletedAt: null, isAvailable: true },
          orderBy: { sortOrder: 'asc' },
          include: {
            variants: {
              where: { isAvailable: true },
              orderBy: { sortOrder: 'asc' },
            },
          },
        },
      },
    });

    const menu = { categories };
    await this.redis.setJson(cacheKey, menu, CacheTTL.MENU_FULL);
    return menu;
  }

  async getBusinessInfo(slug: string) {
    const tenantId = await this.resolveTenantId(slug);
    const cacheKey = CacheKeys.PROFILE(tenantId);
    const cached = await this.redis.getJson(cacheKey);
    if (cached) return cached;

    const profile = await this.prisma.businessProfile.findUnique({
      where: { tenantId },
    });
    if (!profile) throw new NotFoundException('Isletme profili bulunamadi');

    await this.redis.setJson(cacheKey, profile, CacheTTL.PROFILE);
    return profile;
  }

  async getActiveSlugs(): Promise<string[]> {
    const tenants = await this.prisma.tenant.findMany({
      where: { status: 'active', deletedAt: null },
      select: { slug: true },
    });
    return tenants.map((t) => t.slug);
  }

  async getActiveTemplate(slug: string) {
    const tenantId = await this.resolveTenantId(slug);
    const cacheKey = CacheKeys.TEMPLATE_ACTIVE(tenantId);
    const cached = await this.redis.getJson(cacheKey);
    if (cached) return cached;

    const template = await this.prisma.menuTemplate.findFirst({
      where: { tenantId, isActive: true },
    });

    if (template) {
      await this.redis.setJson(cacheKey, template, CacheTTL.TEMPLATE_ACTIVE);
    }
    return template;
  }
}
