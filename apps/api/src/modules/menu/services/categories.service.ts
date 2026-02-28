import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../database/prisma.service';
import { RedisService } from '../../../cache/redis.service';
import { CacheKeys } from '../../../common/constants/cache-keys';
import { CreateCategoryDto, UpdateCategoryDto, ReorderDto } from '../dto/category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    private prisma: PrismaService,
    private redis: RedisService,
  ) {}

  async findAll(tenantId: string) {
    return this.prisma.category.findMany({
      where: { tenantId, deletedAt: null },
      orderBy: { sortOrder: 'asc' },
    });
  }

  async findOne(tenantId: string, id: string) {
    const category = await this.prisma.category.findFirst({
      where: { id, tenantId, deletedAt: null },
      include: {
        products: {
          where: { deletedAt: null },
          orderBy: { sortOrder: 'asc' },
        },
      },
    });
    if (!category) {
      throw new NotFoundException('Kategori bulunamadi');
    }
    return category;
  }

  async create(tenantId: string, dto: CreateCategoryDto) {
    const category = await this.prisma.category.create({
      data: {
        tenantId,
        name: dto.name,
        description: dto.description as any,
        imageUrl: dto.imageUrl,
        sortOrder: dto.sortOrder ?? 0,
        isVisible: dto.isVisible ?? true,
      },
    });
    await this.invalidateMenuCache(tenantId);
    return category;
  }

  async update(tenantId: string, id: string, dto: UpdateCategoryDto) {
    await this.findOne(tenantId, id);
    const category = await this.prisma.category.update({
      where: { id },
      data: {
        name: dto.name as any,
        description: dto.description as any,
        imageUrl: dto.imageUrl,
        sortOrder: dto.sortOrder,
        isVisible: dto.isVisible,
      },
    });
    await this.invalidateMenuCache(tenantId);
    return category;
  }

  async remove(tenantId: string, id: string) {
    await this.findOne(tenantId, id);
    await this.prisma.category.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
    await this.invalidateMenuCache(tenantId);
    return { message: 'Kategori silindi' };
  }

  async reorder(tenantId: string, dto: ReorderDto) {
    await this.prisma.$transaction(
      dto.items.map((item) =>
        this.prisma.category.update({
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
