import { Controller, Get, Post, Patch, Delete, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { ProductsService } from '../services/products.service';
import { CurrentTenant } from '../../../common/decorators/current-tenant.decorator';
import { CreateProductDto, UpdateProductDto } from '../dto/product.dto';
import { ReorderDto } from '../dto/category.dto';

@ApiTags('Products')
@ApiBearerAuth()
@Controller('products')
export class ProductsController {
  constructor(private productsService: ProductsService) {}

  @Get()
  findAll(@CurrentTenant() tenantId: string, @Query('categoryId') categoryId?: string) {
    return this.productsService.findAll(tenantId, categoryId);
  }

  @Post()
  create(@CurrentTenant() tenantId: string, @Body() dto: CreateProductDto) {
    return this.productsService.create(tenantId, dto);
  }

  @Get(':id')
  findOne(@CurrentTenant() tenantId: string, @Param('id') id: string) {
    return this.productsService.findOne(tenantId, id);
  }

  @Patch(':id')
  update(
    @CurrentTenant() tenantId: string,
    @Param('id') id: string,
    @Body() dto: UpdateProductDto,
  ) {
    return this.productsService.update(tenantId, id, dto);
  }

  @Delete(':id')
  remove(@CurrentTenant() tenantId: string, @Param('id') id: string) {
    return this.productsService.remove(tenantId, id);
  }

  @Patch(':id/availability')
  toggleAvailability(@CurrentTenant() tenantId: string, @Param('id') id: string) {
    return this.productsService.toggleAvailability(tenantId, id);
  }

  @Patch(':id/featured')
  toggleFeatured(@CurrentTenant() tenantId: string, @Param('id') id: string) {
    return this.productsService.toggleFeatured(tenantId, id);
  }

  @Patch('reorder')
  reorder(@CurrentTenant() tenantId: string, @Body() dto: ReorderDto) {
    return this.productsService.reorder(tenantId, dto);
  }
}
