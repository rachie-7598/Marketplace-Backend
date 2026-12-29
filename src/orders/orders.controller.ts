import { Body, Controller, Get, ParseIntPipe, Post, Query } from "@nestjs/common";
import { OrdersService } from "./orders.service";
import { orderDTO } from "./dto/create-order.dto";
import { skip } from "node:test";
import { take } from "rxjs";

@Controller()
export class OrdersController{
    constructor( private readonly orderService:OrdersService){}
@Post('/api/create-orders')
createOrder(@Body()body:orderDTO){
    return this.orderService.createOrder(body)
}
@Get('/api/find-all')
findAll(@Query('take',ParseIntPipe) take:number ,@Query('skip',ParseIntPipe)skip:number){
    return this.orderService.findAll(take,skip)
}
@Get('/api/find-by-id')
findById(@Query('id',ParseIntPipe)id:number){
    return this.orderService.findOneByid(id)
}

    }

