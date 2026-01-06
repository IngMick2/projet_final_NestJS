import { Controller, Post, Get, Param, UseGuards, Body, Patch, Delete } from '@nestjs/common';
import { AccountsService } from './accounts.service';
import {  JwtStrategy } from '../auth/jwt-auth.guard';

@UseGuards(JwtStrategy)
@Controller('accounts')
export class AccountsController {
  constructor(private accountsService: AccountsService) {}

  // Créer un compte pour un client
  @Post()
  create(@Body('clientId') clientId: number) {
    return this.accountsService.create(clientId);
  }

  // Lister tous les comptes
  @Get()
  findAll() {
    return this.accountsService.findAll();
  }

  // Voir le solde d'un compte
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.accountsService.findOne(+id);
  }

  @Patch(':id')
update(@Param('id') id: string, @Body() body: any) {
  return this.accountsService.update(+id, body);
}

@Delete(':id')
remove(@Param('id') id: string) {
  return this.accountsService.remove(+id);
}

}
