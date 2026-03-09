import { Controller, Get, Param, Patch, Post, Delete,Options } from '@nestjs/common';

@Controller('customers')
export class CustomersController {

    @Get()
    findAll() {
        return 'This action returns all customers';
    }

    @Post()
    create() {
        return 'This action adds a new customer';
    }

    @Get(':id')
    findOne(@Param('id') id: number) {
        return `This action returns customer with ID: ${id}`;
    }
    @Patch(':id')
    partialUpdate(@Param('id') id: number) {
        return `This action partially updates customer with ID: ${id}`;
    }
    @Delete(':id')
    remove(@Param('id') id: number) {
        return `This action removes customer with ID: ${id}`;
    }


}
