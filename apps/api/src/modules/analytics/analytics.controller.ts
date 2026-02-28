import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AnalyticsService } from './analytics.service';
import { CurrentTenant } from '../../common/decorators/current-tenant.decorator';

@ApiTags('Analytics')
@ApiBearerAuth()
@Controller('analytics')
export class AnalyticsController {
  constructor(private analyticsService: AnalyticsService) {}

  @Get('overview')
  getOverview(@CurrentTenant() tenantId: string) {
    return this.analyticsService.getOverview(tenantId);
  }

  @Get('scans')
  getScanTimeSeries(
    @CurrentTenant() tenantId: string,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ) {
    return this.analyticsService.getScanTimeSeries(tenantId, startDate, endDate);
  }

  @Get('scans/heatmap')
  getHeatmap(@CurrentTenant() tenantId: string) {
    return this.analyticsService.getHeatmap(tenantId);
  }

  @Get('devices')
  getDeviceBreakdown(@CurrentTenant() tenantId: string) {
    return this.analyticsService.getDeviceBreakdown(tenantId);
  }
}
