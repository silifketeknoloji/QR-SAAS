import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { RedisService } from '../../cache/redis.service';
import { CacheKeys, CacheTTL } from '../../common/constants/cache-keys';

@Injectable()
export class AnalyticsService {
  constructor(
    private prisma: PrismaService,
    private redis: RedisService,
  ) {}

  async getOverview(tenantId: string) {
    const cacheKey = CacheKeys.ANALYTICS_OVERVIEW(tenantId);
    const cached = await this.redis.getJson(cacheKey);
    if (cached) return cached;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [totalScans, totalScansToday, totalQrCodes, activeQrCodes, totalProducts, topQrCodes] =
      await Promise.all([
        this.prisma.qrScan.count({ where: { tenantId } }),
        this.prisma.qrScan.count({
          where: { tenantId, scannedAt: { gte: today } },
        }),
        this.prisma.qrCode.count({ where: { tenantId, deletedAt: null } }),
        this.prisma.qrCode.count({ where: { tenantId, isActive: true, deletedAt: null } }),
        this.prisma.product.count({ where: { tenantId, deletedAt: null } }),
        this.prisma.qrCode.findMany({
          where: { tenantId, deletedAt: null },
          orderBy: { totalScans: 'desc' },
          take: 5,
          select: { id: true, label: true, totalScans: true },
        }),
      ]);

    const overview = {
      totalScans,
      totalScansToday,
      scanGrowthPercent: 0,
      totalQrCodes,
      activeQrCodes,
      topQrCodes: topQrCodes.map((q: any) => ({
        id: q.id,
        label: q.label || 'Isimsiz',
        scans: q.totalScans,
      })),
      totalProducts,
    };

    await this.redis.setJson(cacheKey, overview, CacheTTL.ANALYTICS_OVERVIEW);
    return overview;
  }

  async getScanTimeSeries(tenantId: string, startDate: string, endDate: string) {
    const stats = await this.prisma.qrScanDailyStat.findMany({
      where: {
        tenantId,
        date: {
          gte: new Date(startDate),
          lte: new Date(endDate),
        },
        hour: null,
      },
      orderBy: { date: 'asc' },
    });

    return stats.map((s: any) => ({
      date: s.date.toISOString().split('T')[0],
      scanCount: s.scanCount,
      uniqueDevices: s.uniqueDevices,
    }));
  }

  async getHeatmap(tenantId: string) {
    const stats = await this.prisma.qrScanDailyStat.findMany({
      where: {
        tenantId,
        hour: { not: null },
        date: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
      },
    });

    const heatmap: Array<{ day: number; hour: number; value: number }> = [];
    for (const stat of stats) {
      if (stat.hour !== null) {
        heatmap.push({
          day: stat.date.getDay(),
          hour: stat.hour,
          value: stat.scanCount,
        });
      }
    }
    return heatmap;
  }

  async getDeviceBreakdown(tenantId: string) {
    const stats = await this.prisma.qrScanDailyStat.aggregate({
      where: { tenantId },
      _sum: {
        mobileCount: true,
        tabletCount: true,
        desktopCount: true,
        scanCount: true,
      },
    });

    return {
      mobile: stats._sum.mobileCount || 0,
      tablet: stats._sum.tabletCount || 0,
      desktop: stats._sum.desktopCount || 0,
      total: stats._sum.scanCount || 0,
    };
  }
}
