import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "../../users/entities/user.entity";
import { userInfo } from "node:os";

@Entity('orders')
export class order{
    @PrimaryGeneratedColumn()
    id!:number
    @Column()
    status!:string
    @Column()
    totalamount!:number
    @ManyToOne(()=>User,(user)=>
    user.orders)
    @JoinColumn({name:'userId'})
    user: any;User: any;
}