import { Controller ,Get , Patch , Post , Delete , Param } from '@nestjs/common';

@Controller('categories')
export class CategoriesController {

    @Get()
    findAll() {
        return 'This action returns all categories';
    }
    @Get(':id')
    findOne(@Param('id') id: number) {
        return `This action returns a #${id} category`;
    }

    @Post()
    create() {
        return 'This action adds a new category';
    }   
    @Patch(':id')
    partialUpdate(@Param('id') id: number) {
        return `This action partially updates a #${id} category`;
    }
    @Delete(':id')
    remove(@Param('id') id: number) {
        return `This action removes a #${id} category`;
    }

}
