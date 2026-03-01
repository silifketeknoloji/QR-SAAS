import { Controller, Get, Post, Patch, Delete, Body, Param, Res, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { Response } from 'express';
import * as QRCode from 'qrcode';
import { QrService } from './qr.service';
import { CurrentTenant } from '../../common/decorators/current-tenant.decorator';
import { CreateQrCodeDto, UpdateQrCodeDto, DownloadQrQueryDto } from './dto/qr.dto';

@ApiTags('QR Codes')
@ApiBearerAuth()
@Controller('qr-codes')
export class QrController {
  constructor(private qrService: QrService) {}

  @Get()
  findAll(@CurrentTenant() tenantId: string) {
    return this.qrService.findAll(tenantId);
  }

  @Post()
  create(
    @CurrentTenant() tenantId: string,
    @Body() body: CreateQrCodeDto,
  ) {
    return this.qrService.create(tenantId, body);
  }

  @Get(':id')
  findOne(@CurrentTenant() tenantId: string, @Param('id') id: string) {
    return this.qrService.findOne(tenantId, id);
  }

  @Patch(':id')
  update(
    @CurrentTenant() tenantId: string,
    @Param('id') id: string,
    @Body() body: UpdateQrCodeDto,
  ) {
    return this.qrService.update(tenantId, id, body);
  }

  @Delete(':id')
  remove(@CurrentTenant() tenantId: string, @Param('id') id: string) {
    return this.qrService.remove(tenantId, id);
  }

  @Get(':id/download')
  async download(
    @CurrentTenant() tenantId: string,
    @Param('id') id: string,
    @Query() query: DownloadQrQueryDto,
    @Res() res: Response,
  ) {
    const qr = await this.qrService.findOne(tenantId, id);
    const tenant = await this.qrService.getTenantSlug(tenantId);
    const menuUrl = `${process.env.APP_URL || 'http://localhost:3000'}/m?qr=${qr.code}${qr.tableNumber ? `&t=${qr.tableNumber}` : ''}`;

    const format = query.format || 'png';
    if (format === 'svg') {
      const svg = await QRCode.toString(menuUrl, {
        type: 'svg',
        width: 300,
        margin: 2,
        color: { dark: '#000000', light: '#FFFFFF' },
      });
      res.setHeader('Content-Type', 'image/svg+xml');
      res.setHeader('Content-Disposition', `attachment; filename="qr-${qr.code}.svg"`);
      return res.send(svg);
    }

    const buffer = await QRCode.toBuffer(menuUrl, {
      type: 'png',
      width: 300,
      margin: 2,
      color: { dark: '#000000', light: '#FFFFFF' },
    });
    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Content-Disposition', `attachment; filename="qr-${qr.code}.png"`);
    return res.send(buffer);
  }
}
