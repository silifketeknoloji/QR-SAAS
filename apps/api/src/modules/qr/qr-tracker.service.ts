import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { RedisService } from '../../cache/redis.service';
import { CacheKeys, CacheTTL } from '../../common/constants/cache-keys';
import { hashSHA256 } from '@qrmenu/utils';

@Injectable()
export class QrTrackerService {
  private readonly logger = new Logger(QrTrackerService.name);

  constructor(
    private prisma: PrismaService,
    private redis: RedisService,
  ) {}

  async trackScan(
    code: string,
    meta: {
      ip?: string;
      userAgent?: string;
      tableNumber?: string;
    },
  ): Promise<{ tenantSlug: string } | null> {
    // 1. Resolve QR code
    let qrData = await this.redis.getJson<{ tenantId: string; qrCodeId: string }>(
      CacheKeys.QR_CODE(code),
    );

    if (!qrData) {
      const qr = await this.prisma.qrCode.findUnique({
        where: { code },
        include: { tenant: { select: { slug: true, id: true } } },
      });
      if (!qr || !qr.isActive || qr.deletedAt) return null;
      qrData = { tenantId: qr.tenantId, qrCodeId: qr.id };
      await this.redis.setJson(CacheKeys.QR_CODE(code), qrData, CacheTTL.QR_CODE);
    }

    // 2. Dedup check
    const sessionId = hashSHA256(`${meta.ip || ''}:${meta.userAgent || ''}:${code}`).slice(0, 16);
    const dedupKey = `scan_dedup:${qrData.qrCodeId}:${sessionId}`;
    const isDuplicate = await this.redis.exists(dedupKey);
    if (isDuplicate) {
      // Still return slug for redirect
      const tenant = await this.prisma.tenant.findUnique({
        where: { id: qrData.tenantId },
        select: { slug: true },
      });
      return tenant ? { tenantSlug: tenant.slug } : null;
    }
    await this.redis.set(dedupKey, '1', 1800); // 30min TTL

    // 3. Parse device info
    const deviceType = this.parseDeviceType(meta.userAgent || '');

    // 4. Record scan (fire-and-forget)
    try {
      await this.prisma.qrScan.create({
        data: {
          tenantId: qrData.tenantId,
          qrCodeId: qrData.qrCodeId,
          ipHash: meta.ip ? hashSHA256(meta.ip) : null,
          userAgent: meta.userAgent?.slice(0, 500),
          deviceType,
          tableNumber: meta.tableNumber,
          sessionId,
        },
      });

      // Increment total scans
      await this.prisma.qrCode.update({
        where: { id: qrData.qrCodeId },
        data: {
          totalScans: { increment: 1 },
          lastScannedAt: new Date(),
        },
      });
    } catch (err) {
      this.logger.error(`Failed to record scan for code ${code}`, err);
    }

    // 5. Get tenant slug for redirect
    const tenant = await this.prisma.tenant.findUnique({
      where: { id: qrData.tenantId },
      select: { slug: true },
    });

    return tenant ? { tenantSlug: tenant.slug } : null;
  }

  private parseDeviceType(ua: string): string {
    const lower = ua.toLowerCase();
    if (/tablet|ipad/.test(lower)) return 'tablet';
    if (/mobile|android|iphone/.test(lower)) return 'mobile';
    return 'desktop';
  }
}
