import { ConflictException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "../users/entities/user.entity";
import { Repository } from "typeorm";
import { JwtService } from "@nestjs/jwt";
import { RegisterDto,} from "./dto/register.dto";
import * as bcrypt from 'bcrypt'
import { LoginDto } from "./dto/login.dto";
import { access } from "fs";
@Injectable()
export class AuthService {
constructor(
@InjectRepository(User)
private userRepository:Repository<User>,
private jwtService:JwtService,
){}
async register(registerDto:RegisterDto){
  const existingUser=await this.userRepository.findOne({
    where:{email:registerDto.email}
  })  
  if(existingUser){
    throw new ConflictException('Email already exist')
  }
  const hashpassword= await bcrypt.hash(registerDto.password,10)
  const newUser=this.userRepository.create({
    ...registerDto,password:hashpassword,
  });
  await this.userRepository.save(newUser)
  return{
    message:'registration successsfull'
  }
}
async login(loginDto:LoginDto){
    const user=await this.userRepository.findOne({
        where:{email:loginDto.email}
    })
    if(!user){
        throw new ConflictException('User already exist')
    }
    const iSPasswordValid=await bcrypt.compare(
        loginDto.password,user.password
    );
    if(!iSPasswordValid){
        throw  new ConflictException ('this password is wrong')
    }
    const payload={
        sub:user.id,
        email:user.email
    };
    const token = await this.jwtService.signAsync(payload);
    return{
        message:'login succsessfully',
        access_token:token
    }
}

}