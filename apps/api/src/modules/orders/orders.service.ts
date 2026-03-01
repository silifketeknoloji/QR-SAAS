import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { RedisService } from '../../cache/redis.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrderStatus, Prisma } from '@prisma/client';

const VALID_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  PENDING: [OrderStatus.PREPARING, OrderStatus.CANCELLED],
  PREPARING: [OrderStatus.READY, OrderStatus.CANCELLED],
  READY: [OrderStatus.SERVED, OrderStatus.CANCELLED],
  SERVED: [],
  CANCELLED: [],
};

@Injectable()
export class OrdersService {
  constructor(
    private prisma: PrismaService,
    private redis: RedisService,
  ) {}

  // ── Public (musteri tarafi) ─────────────────────────────────

  async resolveSlugToTenant(slug: string) {
    const cacheKey = `tenant:slug:${slug}`;
    const cached = await this.redis.get(cacheKey);
    if (cached) {
      const tenant = await this.prisma.tenant.findUnique({
        where: { id: cached },
        select: { id: true, subscriptionTier: true },
      });
      if (tenant) return tenant;
    }

    const tenant = await this.prisma.tenant.findUnique({
      where: { slug },
      select: { id: true, subscriptionTier: true },
    });
    if (!tenant) throw new NotFoundException('Isletme bulunamadi');

    await this.redis.set(cacheKey, tenant.id, 300);
    return tenant;
  }

  async checkOrderingFeature(subscriptionTier: string): Promise<void> {
    const cacheKey = `plan:features:${subscriptionTier}`;
    let features = await this.redis.getJson<string[]>(cacheKey);

    if (!features) {
      const plan = await this.prisma.subscriptionPlan.findUnique({
        where: { slug: subscriptionTier },
        select: { features: true },
      });
      features = (plan?.features as string[]) || [];
      await this.redis.setJson(cacheKey, features, 600);
    }

    if (!features.includes('ordering')) {
      throw new ForbiddenException('Bu isletmede siparis ozelligi aktif degil');
    }
  }

  async createOrder(slug: string, dto: CreateOrderDto) {
    const tenant = await this.resolveSlugToTenant(slug);
    await this.checkOrderingFeature(tenant.subscriptionTier);

    if (!dto.items || dto.items.length === 0) {
      throw new BadRequestException('En az bir urun gerekli');
    }

    // Urunleri getir
    const productIds = dto.items.map((i) => i.productId);
    const products = await this.prisma.product.findMany({
      where: { id: { in: productIds }, tenantId: tenant.id, deletedAt: null },
      include: { variants: true },
    });

    const productMap = new Map(products.map((p) => [p.id, p]));

    // Dogrulama + fiyat hesaplama
    const orderItems: {
      productId: string;
      variantId: string | null;
      productName: any;
      variantName: any;
      unitPrice: Prisma.Decimal;
      quantity: number;
      note: string | null;
    }[] = [];

    let totalAmount = new Prisma.Decimal(0);
    let itemCount = 0;

    for (const item of dto.items) {
      const product = productMap.get(item.productId);
      if (!product) {
        throw new BadRequestException(`Urun bulunamadi: ${item.productId}`);
      }
      if (!product.isAvailable) {
        throw new BadRequestException(`Urun mevcut degil: ${(product.name as any)?.tr || item.productId}`);
      }

      let unitPrice = product.price;
      let variantName: any = null;
      let variantId: string | null = null;

      if (item.variantId) {
        const variant = product.variants.find((v) => v.id === item.variantId);
        if (!variant) {
          throw new BadRequestException(`Varyant bulunamadi: ${item.variantId}`);
        }
        if (!variant.isAvailable) {
          throw new BadRequestException(`Varyant mevcut degil: ${(variant.name as any)?.tr || item.variantId}`);
        }
        unitPrice = product.price.add(variant.priceModifier);
        variantName = variant.name;
        variantId = variant.id;
      }

      const lineTotal = unitPrice.mul(item.quantity);
      totalAmount = totalAmount.add(lineTotal);
      itemCount += item.quantity;

      orderItems.push({
        productId: product.id,
        variantId,
        productName: product.name,
        variantName,
        unitPrice,
        quantity: item.quantity,
        note: item.note || null,
      });
    }

    // Transaction: order number + order + items
    const order = await this.prisma.$transaction(async (tx) => {
      const lastOrder = await tx.order.findFirst({
        where: { tenantId: tenant.id },
        orderBy: { orderNumber: 'desc' },
        select: { orderNumber: true },
      });

      const orderNumber = (lastOrder?.orderNumber ?? 0) + 1;

      return tx.order.create({
        data: {
          tenantId: tenant.id,
          orderNumber,
          sessionId: dto.sessionId,
          tableNumber: dto.tableNumber || null,
          note: dto.note || null,
          totalAmount,
          itemCount,
          items: {
            create: orderItems,
          },
        },
        include: {
          items: true,
        },
      });
    });

    return order;
  }

  async getSessionOrders(slug: string, sessionId: string) {
    const tenant = await this.resolveSlugToTenant(slug);

    return this.prisma.order.findMany({
      where: { tenantId: tenant.id, sessionId },
      include: { items: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  // ── Dashboard (isletme tarafi) ───────────────────────────────

  async findAll(tenantId: string, status?: OrderStatus, tableNumber?: string) {
    return this.prisma.order.findMany({
      where: {
        tenantId,
        ...(status && { status }),
        ...(tableNumber && { tableNumber }),
      },
      include: { items: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findActive(tenantId: string) {
    return this.prisma.order.findMany({
      where: {
        tenantId,
        status: { in: [OrderStatus.PENDING, OrderStatus.PREPARING, OrderStatus.READY] },
      },
      include: { items: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getPendingCount(tenantId: string) {
    const count = await this.prisma.order.count({
      where: { tenantId, status: OrderStatus.PENDING },
    });
    return { count };
  }

  async updateStatus(tenantId: string, orderId: string, newStatus: OrderStatus) {
    const order = await this.prisma.order.findFirst({
      where: { id: orderId, tenantId },
    });

    if (!order) {
      throw new NotFoundException('Siparis bulunamadi');
    }

    const allowedStatuses = VALID_TRANSITIONS[order.status];
    if (!allowedStatuses.includes(newStatus)) {
      throw new BadRequestException(
        `${order.status} durumundan ${newStatus} durumuna gecilemez`,
      );
    }

    const updated = await this.prisma.order.update({
      where: { id: orderId },
      data: { status: newStatus },
      include: { items: true },
    });

    return updated;
  }

  // ── Feature check (public endpoint'ler icin) ─────────────────

  async isOrderingEnabled(slug: string): Promise<boolean> {
    try {
      const tenant = await this.resolveSlugToTenant(slug);
      await this.checkOrderingFeature(tenant.subscriptionTier);
      return true;
    } catch {
      return false;
    }
  }
}
