import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { RedisService } from '../../cache/redis.service';
import { CacheKeys, CacheTTL } from '../../common/constants/cache-keys';

@Injectable()
export class TemplatesService {
  constructor(
    private prisma: PrismaService,
    private redis: RedisService,
  ) {}

  async findAll(tenantId: string) {
    const [tenantTemplates, systemTemplates] = await Promise.all([
      this.prisma.menuTemplate.findMany({
        where: { tenantId },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.menuTemplate.findMany({
        where: { isSystem: true },
        orderBy: { name: 'asc' },
      }),
    ]);
    return { tenantTemplates, systemTemplates };
  }

  async findSystemTemplates() {
    return this.prisma.menuTemplate.findMany({
      where: { isSystem: true },
      orderBy: { name: 'asc' },
    });
  }

  async findOne(tenantId: string, id: string) {
    const template = await this.prisma.menuTemplate.findFirst({
      where: {
        id,
        OR: [{ tenantId }, { isSystem: true }],
      },
    });
    if (!template) {
      throw new NotFoundException('Sablon bulunamadi');
    }
    return template;
  }

  async create(tenantId: string, data: { name: string; slug: string; config: any }) {
    return this.prisma.menuTemplate.create({
      data: {
        tenantId,
        name: data.name,
        slug: data.slug,
        config: data.config,
        isSystem: false,
        isActive: false,
      },
    });
  }

  async update(tenantId: string, id: string, data: { name?: string; config?: any }) {
    const template = await this.prisma.menuTemplate.findFirst({
      where: { id, tenantId },
    });
    if (!template) {
      throw new NotFoundException('Sablon bulunamadi');
    }
    if (template.isSystem) {
      throw new ForbiddenException('Sistem sablonlari duzenlenemez');
    }
    const updated = await this.prisma.menuTemplate.update({
      where: { id },
      data: {
        name: data.name,
        config: data.config,
      },
    });
    await this.redis.del(CacheKeys.TEMPLATE_ACTIVE(tenantId));
    return updated;
  }

  async remove(tenantId: string, id: string) {
    const template = await this.prisma.menuTemplate.findFirst({
      where: { id, tenantId },
    });
    if (!template) {
      throw new NotFoundException('Sablon bulunamadi');
    }
    if (template.isSystem) {
      throw new ForbiddenException('Sistem sablonlari silinemez');
    }
    await this.prisma.menuTemplate.delete({ where: { id } });
    return { message: 'Sablon silindi' };
  }

  async activate(tenantId: string, id: string) {
    // Deactivate current
    await this.prisma.menuTemplate.updateMany({
      where: { tenantId, isActive: true },
      data: { isActive: false },
    });

    // Activate new - could be system or tenant template
    const template = await this.prisma.menuTemplate.findFirst({
      where: { id, OR: [{ tenantId }, { isSystem: true }] },
    });
    if (!template) {
      throw new NotFoundException('Sablon bulunamadi');
    }

    // If system template, create a copy for the tenant
    if (template.isSystem) {
      await this.prisma.menuTemplate.create({
        data: {
          tenantId,
          name: template.name,
          slug: template.slug,
          config: template.config as any,
          isActive: true,
          minPlan: template.minPlan,
        },
      });
    } else {
      await this.prisma.menuTemplate.update({
        where: { id },
        data: { isActive: true },
      });
    }

    await this.redis.del(CacheKeys.TEMPLATE_ACTIVE(tenantId));
    return { message: 'Sablon aktif edildi' };
  }

  async getActiveTemplate(tenantId: string) {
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
