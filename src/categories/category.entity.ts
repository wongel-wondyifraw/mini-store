import {Column, Entity, PrimaryGeneratedColumn , CreateDateColumn} from "typeorm";

@Entity()
export class Category {
  @PrimaryGeneratedColumn()
  id: number;   

  @Column({unique: true})
  name: string;

  @Column({nullable: true})
  description: string;

  @CreateDateColumn()
  createdAt: Date;
}
