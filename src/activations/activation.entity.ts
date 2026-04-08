import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { PromoCode } from 'src/promo-codes/promo-code.entity';

@Entity('activations')
export class Activation {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  email!: string;

  @CreateDateColumn()
  activatedAt!: Date;

  @ManyToOne(() => PromoCode, (promoCode) => promoCode.activations)
  promoCode!: PromoCode;
}
