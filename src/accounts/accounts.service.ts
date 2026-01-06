import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Account } from '../Entities/account.entity';
import { Client } from '../Entities/client.entity';

@Injectable()
export class AccountsService {
  constructor(
    @InjectRepository(Account)
    private accountRepo: Repository<Account>,
    @InjectRepository(Client)
    private clientRepo: Repository<Client>,
  ) {}

  async create(clientId: number) {
    const client = await this.clientRepo.findOne({ where: { id: clientId } });
    if (!client) {
      throw new NotFoundException('Client non trouvé');
    }

    const account = this.accountRepo.create({ client, balance: 0 });
    return this.accountRepo.save(account);
  }

  findAll() {
    return this.accountRepo.find({ relations: ['client'] });
  }

  async findOne(id: number) {
    const account = await this.accountRepo.findOne({ where: { id }, relations: ['client'] });
    if (!account) {
      throw new NotFoundException('Compte non trouvé');
    }
    return account;
  }

  async update(id: number, data: Partial<Account>) {
  const account = await this.accountRepo.findOne({ where: { id } });
  if (!account) throw new NotFoundException('Compte non trouvé');

  Object.assign(account, data);
  return this.accountRepo.save(account);
}

async remove(id: number) {
  const account = await this.accountRepo.findOne({
    where: { id },
    relations: ['transactions'], // chaje transactions
  });

  if (!account) throw new NotFoundException('Compte non trouvé');

  if (account.transactions && account.transactions.length > 0) {
    throw new BadRequestException(
      'Impossible de supprimer ce compte: il possède des transactions',
    );
  }

  return this.accountRepo.remove(account);
}


}
