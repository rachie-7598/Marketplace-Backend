import { Module } from "@nestjs/common";
import { CategoriesService } from "./categories.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Category } from "./entities/category.entity";
import { CategoriesControllers } from "./categories.controller";

@Module({
    imports: [TypeOrmModule.forFeature([Category])],
    controllers:[CategoriesControllers],
    providers:[CategoriesService],
})
export class CategoriesModule{

}