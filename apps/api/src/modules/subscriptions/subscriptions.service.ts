import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class SubscriptionsService {
  constructor(private prisma: PrismaService) {}

  async getPlans() {
    return this.prisma.subscriptionPlan.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: 'asc' },
    });
  }

  async getCurrentSubscription(tenantId: string) {
    const tenant = await this.prisma.tenant.findUnique({
      where: { id: tenantId },
      select: { subscriptionTier: true, stripeCustomerId: true, stripeSubscriptionId: true },
    });
    if (!tenant) throw new NotFoundException('Tenant bulunamadi');

    const plan = await this.prisma.subscriptionPlan.findFirst({
      where: { slug: tenant.subscriptionTier },
    });

    return { tier: tenant.subscriptionTier, plan };
  }

  async getUsage(tenantId: string) {
    const [productCount, categoryCount, qrCodeCount] = await Promise.all([
      this.prisma.product.count({ where: { tenantId, deletedAt: null } }),
      this.prisma.category.count({ where: { tenantId, deletedAt: null } }),
      this.prisma.qrCode.count({ where: { tenantId, deletedAt: null } }),
    ]);

    const tenant = await this.prisma.tenant.findUnique({
      where: { id: tenantId },
      select: { subscriptionTier: true },
    });

    const plan = await this.prisma.subscriptionPlan.findFirst({
      where: { slug: tenant?.subscriptionTier || 'basic' },
    });

    return {
      products: { used: productCount, limit: plan?.maxProducts || 50 },
      categories: { used: categoryCount, limit: plan?.maxCategories || 10 },
      qrCodes: { used: qrCodeCount, limit: plan?.maxQrCodes || 5 },
    };
  }
}
