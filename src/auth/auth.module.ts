import { Module } from "@nestjs/common";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "../users/entities/user.entity";
import { PassportModule } from "@nestjs/passport";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule, ConfigService } from "@nestjs/config";

@Module({
    imports:[
        TypeOrmModule.forFeature([User]),
        PassportModule.register({
            defaultStrategy:'jwt',
        }),
        JwtModule.registerAsync({
            imports:[ConfigModule],
            inject:[ConfigService],
            useFactory:(configService:ConfigService)=>({
                secret:configService.get<string>('JWT_SECRECT'),
                signOptions:{
                    expiresIn:'1d'
                }
            })
        })
    ],
    controllers: [AuthController],
    providers:[AuthService]
})
export class AuthModule {}