import { Controller, Post, Body, Param, UseGuards, Get } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { JwtStrategy } from '../auth/jwt-auth.guard';

@UseGuards(JwtStrategy)
@Controller('transactions')
export class TransactionsController {
  constructor(private transactionsService: TransactionsService) {}

  @Post(':id/deposit')
  deposit(
    @Param('id') id: string,
    @Body('amount') amount: number,
  ) {
    return this.transactionsService.deposit(+id, amount);
  }

  @Post(':id/retrait')
  withdrawal(
    @Param('id') id: string,
    @Body('amount') amount: number,
  ) {
    return this.transactionsService.Retrait(+id, amount);
  }

  @Get()
  findAll() {
    return this.transactionsService.findAll();
  }
}
