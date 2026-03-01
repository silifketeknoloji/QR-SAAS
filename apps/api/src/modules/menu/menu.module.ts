import { Module } from '@nestjs/common';
import { CategoriesController } from './controllers/categories.controller';
import { ProductsController } from './controllers/products.controller';
import { VariantsController } from './controllers/variants.controller';
import { MenuImportController } from './controllers/menu-import.controller';
import { CategoriesService } from './services/categories.service';
import { ProductsService } from './services/products.service';
import { VariantsService } from './services/variants.service';
import { MenuImportService } from './services/menu-import.service';

@Module({
  controllers: [CategoriesController, ProductsController, VariantsController, MenuImportController],
  providers: [CategoriesService, ProductsService, VariantsService, MenuImportService],
  exports: [CategoriesService, ProductsService],
})
export class MenuModule {}
