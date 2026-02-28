import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { VariantsService } from '../services/variants.service';
import { CurrentTenant } from '../../../common/decorators/current-tenant.decorator';
import { CreateVariantDto, UpdateVariantDto } from '../dto/variant.dto';

@ApiTags('Product Variants')
@ApiBearerAuth()
@Controller('products/:productId/variants')
export class VariantsController {
  constructor(private variantsService: VariantsService) {}

  @Get()
  findAll(@CurrentTenant() tenantId: string, @Param('productId') productId: string) {
    return this.variantsService.findAll(tenantId, productId);
  }

  @Post()
  create(
    @CurrentTenant() tenantId: string,
    @Param('productId') productId: string,
    @Body() dto: CreateVariantDto,
  ) {
    return this.variantsService.create(tenantId, productId, dto);
  }

  @Patch(':id')
  update(
    @CurrentTenant() tenantId: string,
    @Param('productId') productId: string,
    @Param('id') id: string,
    @Body() dto: UpdateVariantDto,
  ) {
    return this.variantsService.update(tenantId, productId, id, dto);
  }

  @Delete(':id')
  remove(
    @CurrentTenant() tenantId: string,
    @Param('productId') productId: string,
    @Param('id') id: string,
  ) {
    return this.variantsService.remove(tenantId, productId, id);
  }
}
