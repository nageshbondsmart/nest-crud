import { Body, Controller, Get, Param,Post } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {

    constructor(private readonly userService:UsersService){}

    @Get()
    getUsers(){
        return this.userService.getUsers();
    }

    @Get('hello')
    hello(){
        return 'hello from user controller';
    }

    @Get(':id')
    getUser(@Param('id')id:string){
        return this.userService.getUserById(id);
    }

    @Post()
    createUser(@Body()body:any){
        return this.userService.creatUser(body);
    }


}
