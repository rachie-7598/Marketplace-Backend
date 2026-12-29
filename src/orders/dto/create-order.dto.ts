import { IsBoolean, IsNumber, IsString } from "class-validator";

export class orderDTO{
    @IsString()
    status!:string
    @IsNumber()
    totalamount!:number
    
}