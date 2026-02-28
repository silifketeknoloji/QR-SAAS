import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { TemplatesService } from './templates.service';
import { CurrentTenant } from '../../common/decorators/current-tenant.decorator';

@ApiTags('Templates')
@ApiBearerAuth()
@Controller('templates')
export class TemplatesController {
  constructor(private templatesService: TemplatesService) {}

  @Get()
  findAll(@CurrentTenant() tenantId: string) {
    return this.templatesService.findAll(tenantId);
  }

  @Get('system')
  findSystemTemplates() {
    return this.templatesService.findSystemTemplates();
  }

  @Post()
  create(
    @CurrentTenant() tenantId: string,
    @Body() body: { name: string; slug: string; config: any },
  ) {
    return this.templatesService.create(tenantId, body);
  }

  @Get(':id')
  findOne(@CurrentTenant() tenantId: string, @Param('id') id: string) {
    return this.templatesService.findOne(tenantId, id);
  }

  @Patch(':id')
  update(
    @CurrentTenant() tenantId: string,
    @Param('id') id: string,
    @Body() body: { name?: string; config?: any },
  ) {
    return this.templatesService.update(tenantId, id, body);
  }

  @Delete(':id')
  remove(@CurrentTenant() tenantId: string, @Param('id') id: string) {
    return this.templatesService.remove(tenantId, id);
  }

  @Post(':id/activate')
  activate(@CurrentTenant() tenantId: string, @Param('id') id: string) {
    return this.templatesService.activate(tenantId, id);
  }
}
