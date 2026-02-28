import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../database/prisma.service';
import { RedisService } from '../../../cache/redis.service';
import { CacheKeys } from '../../../common/constants/cache-keys';
import { CreateVariantDto, UpdateVariantDto } from '../dto/variant.dto';

@Injectable()
export class VariantsService {
  constructor(
    private prisma: PrismaService,
    private redis: RedisService,
  ) {}

  async findAll(tenantId: string, productId: string) {
    return this.prisma.productVariant.findMany({
      where: { tenantId, productId },
      orderBy: { sortOrder: 'asc' },
    });
  }

  async create(tenantId: string, productId: string, dto: CreateVariantDto) {
    const variant = await this.prisma.productVariant.create({
      data: {
        tenantId,
        productId,
        name: dto.name,
        priceModifier: dto.priceModifier,
        isAvailable: dto.isAvailable ?? true,
        sortOrder: dto.sortOrder ?? 0,
      },
    });
    await this.redis.del(CacheKeys.MENU_FULL(tenantId));
    return variant;
  }

  async update(tenantId: string, productId: string, id: string, dto: UpdateVariantDto) {
    const variant = await this.prisma.productVariant.findFirst({
      where: { id, tenantId, productId },
    });
    if (!variant) {
      throw new NotFoundException('Varyant bulunamadi');
    }
    const updated = await this.prisma.productVariant.update({
      where: { id },
      data: {
        name: dto.name as any,
        priceModifier: dto.priceModifier,
        isAvailable: dto.isAvailable,
        sortOrder: dto.sortOrder,
      },
    });
    await this.redis.del(CacheKeys.MENU_FULL(tenantId));
    return updated;
  }

  async remove(tenantId: string, productId: string, id: string) {
    const variant = await this.prisma.productVariant.findFirst({
      where: { id, tenantId, productId },
    });
    if (!variant) {
      throw new NotFoundException('Varyant bulunamadi');
    }
    await this.prisma.productVariant.delete({ where: { id } });
    await this.redis.del(CacheKeys.MENU_FULL(tenantId));
    return { message: 'Varyant silindi' };
  }
}
