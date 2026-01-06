import { Module } from '@nestjs/common';
import { AccountsService } from './accounts.service';
import { AccountsController } from './accounts.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Account } from '../Entities/account.entity';
import { Client } from '../Entities/client.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Account, Client])],
  controllers: [AccountsController],
  providers: [AccountsService],
})
export class AccountsModule {}
