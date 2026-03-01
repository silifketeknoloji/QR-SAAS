import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { RedisService } from '../../cache/redis.service';
import { CacheKeys, CacheTTL } from '../../common/constants/cache-keys';
import { generateRandomCode } from '@qrmenu/utils';

@Injectable()
export class QrService {
  constructor(
    private prisma: PrismaService,
    private redis: RedisService,
  ) {}

  async findAll(tenantId: string) {
    return this.prisma.qrCode.findMany({
      where: { tenantId, deletedAt: null },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(tenantId: string, id: string) {
    const qr = await this.prisma.qrCode.findFirst({
      where: { id, tenantId, deletedAt: null },
    });
    if (!qr) {
      throw new NotFoundException('QR kod bulunamadi');
    }
    return qr;
  }

  async create(
    tenantId: string,
    data: { label?: string; tableNumber?: string; location?: string; styleConfig?: any },
  ) {
    const code = generateRandomCode(8);
    const qr = await this.prisma.qrCode.create({
      data: {
        tenantId,
        code,
        label: data.label,
        tableNumber: data.tableNumber,
        location: data.location,
        styleConfig: data.styleConfig,
      },
    });
    await this.redis.setJson(
      CacheKeys.QR_CODE(code),
      { tenantId, qrCodeId: qr.id },
      CacheTTL.QR_CODE,
    );
    return qr;
  }

  async update(
    tenantId: string,
    id: string,
    data: {
      label?: string;
      tableNumber?: string;
      location?: string;
      styleConfig?: any;
      isActive?: boolean;
    },
  ) {
    const qr = await this.findOne(tenantId, id);
    const updated = await this.prisma.qrCode.update({
      where: { id },
      data: {
        label: data.label,
        tableNumber: data.tableNumber,
        location: data.location,
        styleConfig: data.styleConfig,
        isActive: data.isActive,
      },
    });
    await this.redis.del(CacheKeys.QR_CODE(qr.code));
    return updated;
  }

  async getTenantSlug(tenantId: string): Promise<string> {
    const tenant = await this.prisma.tenant.findUnique({
      where: { id: tenantId },
      select: { slug: true },
    });
    return tenant?.slug || '';
  }

  async remove(tenantId: string, id: string) {
    const qr = await this.findOne(tenantId, id);
    await this.prisma.qrCode.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
    await this.redis.del(CacheKeys.QR_CODE(qr.code));
    return { message: 'QR kod silindi' };
  }
}
