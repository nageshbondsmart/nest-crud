import { Body, Controller, Get, Param, Post, Patch, Delete, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {

    constructor(private readonly userService: UsersService) { }

    // @Post()
    // createUser(@Body()body:{name:string,email:string}){
    //     return this.userService.createUser(body.name,body.email);
    // }

     @Get('search')
    searchUsers(@Query('name') name: string) {
        return this.userService.searchUsers(name);
    }
    
    @Post()
    createUser(@Body() createUserDto: CreateUserDto) {
        return this.userService.createUser(
            createUserDto.name,
            createUserDto.email,
        );
    }

    @Get()
    findAll() {
        return this.userService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: number) {
        return this.userService.findOne(Number(id)); // sting to number conversion
    }

    @Patch(':id')
    update(@Param('id') id: string,
        @Body() updateUserDto: UpdateUserDto,
    ) {
        return this.userService.update(Number(id), updateUserDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.userService.remove(Number(id));
    }


   



}
