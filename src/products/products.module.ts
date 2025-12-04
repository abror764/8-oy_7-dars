import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { Product } from './product.entity';
import { ProductImage } from './product-image.entity';
import { ProductVariant } from './product-variant.entity';
import { CategoriesModule } from '../categories/categories.module';
import { CategoriesService } from '../categories/categories.service';

@Module({
  imports: [TypeOrmModule.forFeature([Product, ProductImage, ProductVariant]), CategoriesModule],
  providers: [ProductsService, CategoriesService],
  controllers: [ProductsController],
  exports: [ProductsService],
})
export class ProductsModule {}