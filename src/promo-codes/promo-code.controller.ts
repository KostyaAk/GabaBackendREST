import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { PromoCodesService } from './promo-code.service';
import { CreatePromoCodeDto } from './dto/create-promo-code.dto';
import { ActivatePromoCodeDto } from './dto/activate-promo-code.dto';

@Controller('promo-codes')
export class PromoCodesController {
  constructor(private readonly promoCodesService: PromoCodesService) {}

  @Post()
  create(@Body() dto: CreatePromoCodeDto) {
    return this.promoCodesService.create(dto);
  }

  @Get()
  findAll() {
    return this.promoCodesService.findAll();
  }

  @Get(':code')
  findOne(@Param('code') code: string) {
    return this.promoCodesService.findOne(code);
  }

  @Post(':code/activate')
  activate(@Param('code') code: string, @Body() dto: ActivatePromoCodeDto) {
    return this.promoCodesService.activate(code, dto);
  }
}
