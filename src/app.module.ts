import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { AuthModule } from "./auth/auth.module";
import { CartModule } from "./cart/cart.module";
import { TypeOrmModule } from "@nestjs/typeorm";
import { SellerModule } from "./seller/seller.module";
import { UsersModule } from "./users/users.module";
import { CategoriesModule } from "./categories/categories.module";
import { ProductModule } from "./products/products.module";

@Module({
    imports:[
     TypeOrmModule.forRoot({
      type: 'mysql', // or 'mysql', 'sqlite', etc.
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'marketplace_db',
      autoLoadEntities: true, // automatically loads entities registered with forFeature()
      synchronize: true,      // auto-creates tables (disable in production!)
    }),
        AuthModule,CartModule,SellerModule,UsersModule,CategoriesModule,ProductModule],
    controllers: [AppController],
    providers: [AppService]
})
export class AppModule{}