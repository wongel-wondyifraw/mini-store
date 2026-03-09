import { Controller ,Get , Patch , Post , Delete , Param } from '@nestjs/common';

@Controller('catagories')
export class CatagoriesController {

    @Get()
    findAll() {
        return 'This action returns all catagories';
    }
    @Get(':id')
    findOne(@Param('id') id: string) {
        return `This action returns a #${id} catagory`;
    }

    @Post()
    create() {
        return 'This action adds a new catagory';
    }   
    @Patch(':id')
    partialUpdate(@Param('id') id: string) {
        return `This action partially updates a #${id} catagory`;
    }
    @Delete(':id')
    remove(@Param('id') id: string) {
        return `This action removes a #${id} catagory`;
    }

}
