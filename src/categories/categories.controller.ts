import { Body, Controller, Get, ParseIntPipe, Post, Query } from "@nestjs/common";
import { CategoriesService } from "./categories.service";
import { CategoryDTO } from "./dto/category.dto";
import { take } from "rxjs";

@Controller('categories')
export class CategoriesControllers{
    constructor(private readonly categoryService:CategoriesService){}

    @Post('/api/create-category')
    createCategory(@Body() body: CategoryDTO){
        return this.categoryService.createCategory(body);
    }

    @Get('/api/find-all-categories')
    findAllCategories(@Query("take", ParseIntPipe) take: number, @Query('skip', ParseIntPipe) skip: number){
        return this.categoryService.findAllCategories(take, skip);
    }
    @Get('/api/find-one-by-id')
    findOneByid(@Query('id',ParseIntPipe) id:number) {
        return this.categoryService.findOneByid(id);
    }
}