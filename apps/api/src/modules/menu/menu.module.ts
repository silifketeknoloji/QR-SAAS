import { Module } from '@nestjs/common';
import { CategoriesController } from './controllers/categories.controller';
import { ProductsController } from './controllers/products.controller';
import { VariantsController } from './controllers/variants.controller';
import { CategoriesService } from './services/categories.service';
import { ProductsService } from './services/products.service';
import { VariantsService } from './services/variants.service';

@Module({
  controllers: [CategoriesController, ProductsController, VariantsController],
  providers: [CategoriesService, ProductsService, VariantsService],
  exports: [CategoriesService, ProductsService],
})
export class MenuModule {}
