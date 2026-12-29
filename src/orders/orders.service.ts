import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { order } from "./entities/order.entity";
import { Repository } from "typeorm";
import { orderDTO } from "./dto/create-order.dto";
import { ResponseHelper } from "../common/interfaces/response";

@Injectable()
export class OrdersService{
        findAll(take: number, skip: number) {
            throw new Error("Method not implemented.");
        }
        constructor(
            @InjectRepository(order)
            private readonly orderRespository: Repository<order>
        ){}
    
        async createOrder(body: orderDTO) {
            try{
    
            const order = this.orderRespository.create(body);
            await this.orderRespository.save(order);
    
           return ResponseHelper.Success<order>('order created successfully', order);
            }catch(e: any){
                return ResponseHelper.Error<null>(e.message, null);
            }
    
        }
    
        async findAllOrder(take: number = 10, skip: number = 0){
            try{
    
            const order = await this.orderRespository.find({
                take: take,
                skip: skip
            });
            return ResponseHelper.Success<order[]>('Processed Successfully', order)
        }catch(e:any){
            return ResponseHelper.Error<null>(e.message, null);
        }
            
        }
        async findOneByid(id:number){
            try{
                const order = await this.orderRespository.findOneBy({id})
                if(order === null){
                    return ResponseHelper.Error<null>('order  does not exist',null);
                }
                return ResponseHelper.Success<order>('order processed successfully',order)
    
            }catch(e:any){
                        return ResponseHelper.Error<null>(e.message, null);
    
            }
        };
    }
