import { Controller, Get, Patch, Param, Query, Body } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AdminService } from './admin.service';
import { Roles } from '../../common/decorators/roles.decorator';

@ApiTags('Admin')
@ApiBearerAuth()
@Roles('super_admin')
@Controller('admin')
export class AdminController {
  constructor(private adminService: AdminService) {}

  @Get('tenants')
  getTenants(@Query('page') page?: string, @Query('limit') limit?: string) {
    return this.adminService.getTenants(page ? parseInt(page) : 1, limit ? parseInt(limit) : 20);
  }

  @Get('tenants/:id')
  getTenantDetail(@Param('id') id: string) {
    return this.adminService.getTenantDetail(id);
  }

  @Patch('tenants/:id/status')
  updateTenantStatus(@Param('id') id: string, @Body('status') status: string) {
    return this.adminService.updateTenantStatus(id, status);
  }

  @Get('analytics/platform')
  getPlatformStats() {
    return this.adminService.getPlatformStats();
  }
}
