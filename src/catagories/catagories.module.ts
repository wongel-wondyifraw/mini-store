import { Module } from '@nestjs/common';
import { CatagoriesController } from './catagories.controller';
import { CatagoriesService } from './catagories.service';

@Module({
  controllers: [CatagoriesController],
  providers: [CatagoriesService]
})
export class CatagoriesModule {}
