import { Injectable, OnModuleInit } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Category } from "./entities/category.entity";
import { Repository } from "typeorm";
import { CategoryDTO } from "./dto/category.dto";
import { ResponseHelper } from "../common/interfaces/response";

@Injectable()
export class CategoriesService {
    constructor(
        @InjectRepository(Category)
        private readonly categoryRepository: Repository<Category>
    ){}

    async createCategory(body: CategoryDTO) {
        try{

        const category = this.categoryRepository.create(body);
        await this.categoryRepository.save(category);

       return ResponseHelper.Success<Category>('Category created successfully', category);
        }catch(e: any){
            return ResponseHelper.Error<null>(e.message, null);
        }

    }

    async findAllCategories(take: number = 10, skip: number = 0){
        try{

        const categories = await this.categoryRepository.find({
            take: take,
            skip: skip
        });
        return ResponseHelper.Success<Category[]>('Processed Successfully', categories)
    }catch(e:any){
        return ResponseHelper.Error<null>(e.message, null);
    }
        
    }
    async findOneByid(id:number){
        try{
            const category = await this.categoryRepository.findOneBy({id})
            if(category === null){
                return ResponseHelper.Error<null>('Category does not exist',null);
            }
            return ResponseHelper.Success<Category>('Category processed successfully',category)
        }catch(e:any){
                    return ResponseHelper.Error<null>(e.message, null);

        }
    };
}