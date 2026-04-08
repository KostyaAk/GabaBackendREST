import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PromoCode } from './promo-code.entity';
import { Activation } from '../activations/activation.entity';
import { PromoCodesService } from './promo-code.service';
import { PromoCodesController } from './promo-code.controller';

@Module({
  imports: [TypeOrmModule.forFeature([PromoCode, Activation])],
  controllers: [PromoCodesController],
  providers: [PromoCodesService],
})
export class PromoCodesModule {}
