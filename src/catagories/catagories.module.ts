import { Module } from '@nestjs/common';
import { CategoriesController } from './catagories.controller';
import { CatagoriesService } from './catagories.service';

@Module({
  controllers: [CategoriesController],
  providers: [CatagoriesService]
})
export class CatagoriesModule {}
