import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PromoCode } from './promo-code.entity';
import { Activation } from '../activations/activation.entity';
import { CreatePromoCodeDto } from './dto/create-promo-code.dto';
import { ActivatePromoCodeDto } from './dto/activate-promo-code.dto';

@Injectable()
export class PromoCodesService {
  constructor(
    @InjectRepository(PromoCode)
    private promoCodesRepository: Repository<PromoCode>,
    @InjectRepository(Activation)
    private activationsRepository: Repository<Activation>,
  ) {}

  async create(dto: CreatePromoCodeDto): Promise<PromoCode> {
    const existing = await this.promoCodesRepository.findOne({
      where: { code: dto.code },
    });

    if (existing) {
      throw new BadRequestException(`Промокод ${dto.code} уже существует`);
    }

    const promoCode = this.promoCodesRepository.create({
      ...dto,
      expiresAt: new Date(dto.expiresAt),
    });

    return this.promoCodesRepository.save(promoCode);
  }

  async findAll(): Promise<PromoCode[]> {
    return this.promoCodesRepository.find();
  }

  async findOne(code: string): Promise<PromoCode> {
    const promoCode = await this.promoCodesRepository.findOne({
      where: { code },
      relations: ['activations'],
    });

    if (!promoCode) {
      throw new NotFoundException(`Промокод ${code} не найден`);
    }

    return promoCode;
  }

  async activate(code: string, dto: ActivatePromoCodeDto): Promise<Activation> {
    const promoCode = await this.promoCodesRepository.findOne({
      where: { code },
      relations: ['activations'],
    });

    if (!promoCode) {
      throw new NotFoundException(`Промокод ${code} не найден`);
    }

    if (new Date() > promoCode.expiresAt) {
      throw new BadRequestException(`Промокод ${code} истёк`);
    }

    if (promoCode.activations.length >= promoCode.activationLimit) {
      throw new BadRequestException(`Промокод ${code} достиг лимита активаций`);
    }

    const alreadyActivated = await this.activationsRepository.findOne({
      where: { email: dto.email, promoCode: { id: promoCode.id } },
    });

    if (alreadyActivated) {
      throw new BadRequestException(
        `Ползователь с email ${dto.email} уже активировал этот промокод`,
      );
    }

    const activation = this.activationsRepository.create({
      email: dto.email,
      promoCode,
    });

    return this.activationsRepository.save(activation);
  }
}
