import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { TenantsService } from './tenants.service';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('Tenants')
@Controller('tenants')
export class TenantsController {
  constructor(private tenantsService: TenantsService) {}

  @Public()
  @Get('check-slug/:slug')
  @ApiOperation({ summary: 'Slug musaitlik kontrolu' })
  async checkSlug(@Param('slug') slug: string) {
    return this.tenantsService.checkSlug(slug);
  }
}
