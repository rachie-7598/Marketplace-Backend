import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Query } from "@nestjs/common";
import { UsersService } from "./users.service";
import { CreateUserDto } from "./dto/create-user-dto";@Controller()
export class UsersController{
            constructor(private readonly Userservice:UsersService){}
      @Post('api/create-users')
      createUser(@Body() body:CreateUserDto){
            return this.Userservice.createUser(body)
      } 
      @Get('api/find-all-users')
      findAllUsers(@Query('take', ParseIntPipe)take: number,@Query('skip',ParseIntPipe)skip:number){
            return this.Userservice.findAllUsers(take,skip,'a..');
      }
      @Get('api/find-one-by-id')
      findByid(@Query('id',ParseIntPipe)id:number){
            return this.Userservice.findByid(id)
      }
      @Delete('delete-one-student/:id')
      remove(@Param('id')id:number){
            return this.Userservice.remove(+id);
      }

}
        
    

        
    
