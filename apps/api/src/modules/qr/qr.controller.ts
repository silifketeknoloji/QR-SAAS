import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { QrService } from './qr.service';
import { CurrentTenant } from '../../common/decorators/current-tenant.decorator';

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
    @Body()
    body: { label?: string; tableNumber?: string; location?: string; styleConfig?: any },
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
    @Body()
    body: {
      label?: string;
      tableNumber?: string;
      location?: string;
      styleConfig?: any;
      isActive?: boolean;
    },
  ) {
    return this.qrService.update(tenantId, id, body);
  }

  @Delete(':id')
  remove(@CurrentTenant() tenantId: string, @Param('id') id: string) {
    return this.qrService.remove(tenantId, id);
  }
}
