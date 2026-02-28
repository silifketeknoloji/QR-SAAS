import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async getTenants(page: number = 1, limit: number = 20) {
    const skip = (page - 1) * limit;
    const [tenants, total] = await Promise.all([
      this.prisma.tenant.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          businessProfile: {
            select: { businessName: true, logoUrl: true },
          },
          _count: {
            select: {
              userTenants: true,
              qrCodes: true,
              products: true,
            },
          },
        },
      }),
      this.prisma.tenant.count(),
    ]);

    return { tenants, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async getTenantDetail(id: string) {
    const tenant = await this.prisma.tenant.findUnique({
      where: { id },
      include: {
        businessProfile: true,
        userTenants: {
          include: {
            user: {
              select: { id: true, email: true, firstName: true, lastName: true, role: true },
            },
          },
        },
        _count: {
          select: {
            qrCodes: true,
            products: true,
            categories: true,
          },
        },
      },
    });
    if (!tenant) throw new NotFoundException('Tenant bulunamadi');
    return tenant;
  }

  async updateTenantStatus(id: string, status: string) {
    return this.prisma.tenant.update({
      where: { id },
      data: { status },
    });
  }

  async getPlatformStats() {
    const [totalTenants, totalUsers, totalProducts, totalScans] = await Promise.all([
      this.prisma.tenant.count({ where: { deletedAt: null } }),
      this.prisma.user.count({ where: { deletedAt: null } }),
      this.prisma.product.count({ where: { deletedAt: null } }),
      this.prisma.qrScan.count(),
    ]);

    return { totalTenants, totalUsers, totalProducts, totalScans };
  }
}
