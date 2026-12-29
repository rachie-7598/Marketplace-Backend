import { Injectable } from "@nestjs/common";
import { CreateUserDto } from "./dto/create-user-dto";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "./entities/user.entity";
import { Repository } from "typeorm";
import { ResponseHelper } from "../common/interfaces/response";
import { catchError } from "rxjs";

@Injectable()
export class UsersService{
      remove(arg0: number) {
            throw new Error("Method not implemented.");
      }
      findByid(id: number) {
            throw new Error("Method not implemented.");
      }
      findAllUsers(take: number, skip: number, arg0: string) {
            throw new Error("Method not implemented.");
      }
      constructor(
            @InjectRepository(User)
            private readonly userRepository:Repository<User>){}
async createUser(body: CreateUserDto){
      try{
            const user = this.userRepository.create(body); 
            await this.userRepository.save(user)
            return ResponseHelper.Success<User>('user created successfully',user)
      }catch(e:any){
            return ResponseHelper.Error<null>(e.message,null)
      }

      }
      async find(take:number=10,skip:number=0){
            try{
                  const user = await this.userRepository.find({
                    take:take,
                    skip:skip,    
                  });
      return ResponseHelper.Success<User[]>('processed successfully',user)
            }catch(e:any){
                  return ResponseHelper.Error<null>(e.message,null);
            }
      }
      async findOneByid(id:number){
            try{
      const user = await this.userRepository.findOneBy({id})
      if(user ===null){
            return ResponseHelper.Error<null>('user does not exist',null);
      }
      return ResponseHelper.Success<User>('user proccessed successfully',user)

            }catch(e:any){
                  return ResponseHelper.Error<null>(e.message,null);
            }
      }
}
      

