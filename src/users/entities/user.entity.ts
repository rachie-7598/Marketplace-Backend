import { timeStamp } from "console";
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";
import { Timestamp } from "typeorm/driver/mongodb/bson.typings";

@Entity('users')
export class User{
    @PrimaryGeneratedColumn()
    id!:number;
    @Column()
    fullname!:string;
    @Column({unique:true})
    email!:string;
    @Column()
    password!:string;
    @CreateDateColumn({type:"timestamp"})
    createdAt!:Date
    orders: any;
};