import { Controller, Post, Get, Body, Param, UseGuards, Patch, Delete } from '@nestjs/common';
import { ClientsService } from './clients.service';
import { JwtStrategy } from '../auth/jwt-auth.guard';

@UseGuards(JwtStrategy)
@Controller('clients')
export class ClientsController {
  constructor(private clientsService: ClientsService) {}

  @Post()
  create(@Body() body: any) {
    return this.clientsService.create(body);
  }

  @Get()
  findAll() {
    return this.clientsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.clientsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.clientsService.update(+id, body);
  }

@Delete(':id')
async remove(@Param('id') id: string) {
  await this.clientsService.remove(+id);
  return {
    message: 'Client supprimé avec succès',
  };
}

  }

