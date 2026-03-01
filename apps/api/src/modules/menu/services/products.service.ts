import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../database/prisma.service';
import { RedisService } from '../../../cache/redis.service';
import { CacheKeys } from '../../../common/constants/cache-keys';
import { CreateProductDto, UpdateProductDto } from '../dto/product.dto';
import { ReorderDto } from '../dto/category.dto';

@Injectable()
export class ProductsService {
  constructor(
    private prisma: PrismaService,
    private redis: RedisService,
  ) {}

  async findAll(tenantId: string, categoryId?: string) {
    return this.prisma.product.findMany({
      where: {
        tenantId,
        deletedAt: null,
        ...(categoryId && { categoryId }),
      },
      include: {
        variants: {
          orderBy: { sortOrder: 'asc' },
        },
        category: {
          select: { id: true, name: true },
        },
      },
      orderBy: { sortOrder: 'asc' },
    });
  }

  async findOne(tenantId: string, id: string) {
    const product = await this.prisma.product.findFirst({
      where: { id, tenantId, deletedAt: null },
      include: {
        variants: {
          orderBy: { sortOrder: 'asc' },
        },
        category: {
          select: { id: true, name: true },
        },
      },
    });
    if (!product) {
      throw new NotFoundException('Urun bulunamadi');
    }
    return product;
  }

  async create(tenantId: string, dto: CreateProductDto) {
    const product = await this.prisma.product.create({
      data: {
        tenantId,
        categoryId: dto.categoryId,
        name: dto.name,
        description: dto.description as any,
        price: dto.price,
        comparePrice: dto.comparePrice,
        imageUrl: dto.imageUrl,
        thumbnailUrl: dto.thumbnailUrl,
        videoUrl: dto.videoUrl,
        isFeatured: dto.isFeatured ?? false,
        isAvailable: dto.isAvailable ?? true,
        allergens: dto.allergens as any,
        nutritionalInfo: dto.nutritionalInfo as any,
        tags: dto.tags ?? [],
        sortOrder: dto.sortOrder ?? 0,
      },
      include: {
        variants: true,
        category: { select: { id: true, name: true } },
      },
    });
    await this.invalidateMenuCache(tenantId);
    return product;
  }

  async update(tenantId: string, id: string, dto: UpdateProductDto) {
    await this.findOne(tenantId, id);
    const product = await this.prisma.product.update({
      where: { id },
      data: {
        categoryId: dto.categoryId,
        name: dto.name as any,
        description: dto.description as any,
        price: dto.price,
        comparePrice: dto.comparePrice,
        imageUrl: dto.imageUrl,
        thumbnailUrl: dto.thumbnailUrl,
        videoUrl: dto.videoUrl,
        isFeatured: dto.isFeatured,
        isAvailable: dto.isAvailable,
        allergens: dto.allergens as any,
        nutritionalInfo: dto.nutritionalInfo as any,
        tags: dto.tags,
        sortOrder: dto.sortOrder,
      },
      include: {
        variants: true,
        category: { select: { id: true, name: true } },
      },
    });
    await this.invalidateMenuCache(tenantId);
    return product;
  }

  async remove(tenantId: string, id: string) {
    await this.findOne(tenantId, id);
    await this.prisma.product.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
    await this.invalidateMenuCache(tenantId);
    return { message: 'Urun silindi' };
  }

  async toggleAvailability(tenantId: string, id: string) {
    const product = await this.findOne(tenantId, id);
    const updated = await this.prisma.product.update({
      where: { id },
      data: { isAvailable: !product.isAvailable },
    });
    await this.invalidateMenuCache(tenantId);
    return updated;
  }

  async toggleFeatured(tenantId: string, id: string) {
    const product = await this.findOne(tenantId, id);
    const updated = await this.prisma.product.update({
      where: { id },
      data: { isFeatured: !product.isFeatured },
    });
    await this.invalidateMenuCache(tenantId);
    return updated;
  }

  async reorder(tenantId: string, dto: ReorderDto) {
    await this.prisma.$transaction(
      dto.items.map((item) =>
        this.prisma.product.update({
          where: { id: item.id },
          data: { sortOrder: item.sortOrder },
        }),
      ),
    );
    await this.invalidateMenuCache(tenantId);
    return { message: 'Siralama guncellendi' };
  }

  private async invalidateMenuCache(tenantId: string) {
    await this.redis.del(CacheKeys.MENU_FULL(tenantId));
  }
}
