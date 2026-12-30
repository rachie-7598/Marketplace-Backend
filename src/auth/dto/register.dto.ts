import { IsEmail, IsNotEmpty, IsNumber, IsString } from "class-validator";
import { FindOperator } from "typeorm";

export class RegisterDto{
    static password(password: any, arg1: number) {
        throw new Error("Method not implemented.");
    }
  @IsNotEmpty()
  @IsString()
  fullname!:string;
  @IsEmail()
  email!:string;
  @IsString()
  @IsNotEmpty()
  password!:string;
    
    
    

}             