import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Datum {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  email!: string;

  @Column()
  city!: string;
}
