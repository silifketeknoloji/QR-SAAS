import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { RedisService } from '../../cache/redis.service';
import { CACHE_KEYS, CACHE_TTL } from '../../common/constants/cache-keys';

@Injectable()
export class TenantsService {
  constructor(
    private prisma: PrismaService,
    private redis: RedisService,
  ) {}

  async findBySlug(slug: string) {
    const cacheKey = CACHE_KEYS.TENANT_SLUG(slug);
    const cached = await this.redis.getJson<{ id: string; slug: string; status: string }>(cacheKey);
    if (cached) return cached;

    const tenant = await this.prisma.tenant.findUnique({
      where: { slug, deletedAt: null },
      select: { id: true, slug: true, status: true, subscriptionTier: true, name: true },
    });

    if (!tenant) throw new NotFoundException('Isletme bulunamadi');

    await this.redis.setJson(cacheKey, tenant, CACHE_TTL.TENANT);
    return tenant;
  }

  async findById(id: string) {
    const cacheKey = CACHE_KEYS.TENANT_ID(id);
    const cached = await this.redis.getJson(cacheKey);
    if (cached) return cached;

    const tenant = await this.prisma.tenant.findUnique({
      where: { id, deletedAt: null },
    });

    if (!tenant) throw new NotFoundException('Isletme bulunamadi');

    await this.redis.setJson(cacheKey, tenant, CACHE_TTL.TENANT);
    return tenant;
  }

  async checkSlug(slug: string) {
    const existing = await this.prisma.tenant.findUnique({ where: { slug } });
    return { available: !existing, slug };
  }
}
