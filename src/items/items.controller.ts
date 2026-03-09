import { Controller, Get, Patch, Post, Put, Param } from '@nestjs/common';

@Controller('items')
export class ItemsController {
    @Get()
    findAll() {
        return 'This action returns all items';
    }
    @Get(':id')
    findOne(@Param('id') id: string) {
        return `This action returns a #${id} item`;
    }
    @Post()
    create() {
        return 'This action adds a new item';
    }
    @Patch(':id')
    partialUpdate(@Param('id') id: string) {
        return `This action partially updates a #${id} item`;
    }

    
}
