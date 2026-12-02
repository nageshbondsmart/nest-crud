import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {

    getUsers(){
        return ['Nagesh','Pavan','Uday'];
    }

    getUserById(id:string){
        return `user id is ${id}`;
    }

    creatUser(body:any){
        return{
            message:'user created successfully',
            user:body,
        }
    };
}
