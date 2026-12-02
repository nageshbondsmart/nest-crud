import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { AuthGuard } from './aut.guard';


@UseGuards(AuthGuard)
@Controller()
export class AppController {

  //this is DI of AppService
  //instead of creating controller and add u can directly write this 
  //which is private 
  constructor(private readonly appService: AppService) { }


  //call di in this
  // @Get()
  // getHello():string{
  //   return this.appService.getHello();
  // }

  // @Get()
  // getUsers() {
  //   return 'Users';
  // }


  // @Get('hi')
  // getHelloNagesh(): string {
  //   return this.appService.getHelloNagesh();
  // }


  //param
  // @Get(':id')
  // getUser(@Param('id') id: string) {
  //   return `user id is ${id}`;
  // }

  //query  GET /users?name=nagesh
  // @Get()
  // getUsers(@Query('name')name:string){
  //   return `searching for name ${name}`;
  // }

  // @Get()
  // getHello(): string {
  //   return this.appService.getHello();
  // }
  // @Get()
  // getUsers():string{
  //   return 'user API';
  // }

  // @Get('profile')
  // getProfile():string{
  //   return 'hi i am nagesh';
  // }

  // @Get(':id')
  // GetUsers(){
  //   return 7;
  // }


  //@Body() 
  @Post()
  createUser(@Body() body: any) {
    return body;
  }

}
