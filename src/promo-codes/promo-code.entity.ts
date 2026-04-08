import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Activation } from 'src/activations/activation.entity';

@Entity('promo_codes')
export class PromoCode {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  code!: string;

  @Column('decimal', { precision: 5, scale: 2 })
  discount!: number;

  @Column()
  activationLimit!: number;

  @Column()
  expiresAt!: Date;

  @OneToMany(() => Activation, (activation) => activation.promoCode)
  activations!: Activation[];
}
