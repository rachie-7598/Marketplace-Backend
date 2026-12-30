import { Body, Controller, Post, UseGuards } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { PoolConnection } from "mysql2/promise";
import { RegisterDto } from "./dto/register.dto";
import { LoginDto } from "./dto/login.dto";
import { jwtAuthGuard } from "./guards/jwt-auth.guard";

@Controller()
export class AuthController{
constructor( private authService:AuthService){}
@Post('rgister')
register(@Body() registerDto:RegisterDto){
    return
    this.authService.register(registerDto)
}
@Post('login')
login(@Body() loginDto:LoginDto){
    return
    this.authService.login(loginDto)
}
}

