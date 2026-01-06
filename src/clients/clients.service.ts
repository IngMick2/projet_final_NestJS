import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Client } from '../Entities/client.entity';

@Injectable()
export class ClientsService {
  constructor(
    @InjectRepository(Client)
    private clientRepo: Repository<Client>,
  ) {}

  async create(data: Partial<Client>) {
    // Vérifier si l'email existe déjà
    const existing = await this.clientRepo.findOne({ where: { email: data.email } });
    if (existing) {
      throw new BadRequestException('Email déjà utilisé pour un client');
    }

    const client = this.clientRepo.create(data);
    return this.clientRepo.save(client);
  }

  findAll() {
    return this.clientRepo.find();
  }

  async findOne(id: number) {
    const client = await this.clientRepo.findOne({ where: { id } });
    if (!client) {
      throw new NotFoundException('Client non trouvé');
    }
    return client;
  }

  async update(id: number, data: Partial<Client>) {
    const client = await this.clientRepo.findOne({ where: { id } });
    if (!client) throw new NotFoundException('Client non trouvé');

    // Vérifier doublon email si email changé
    if (data.email && data.email !== client.email) {
      const existing = await this.clientRepo.findOne({ where: { email: data.email } });
      if (existing) throw new BadRequestException('Email déjà utilisé');
    }

    Object.assign(client, data);
    return this.clientRepo.save(client);
  }

  async remove(id: number) {
  const client = await this.clientRepo.findOne({
    where: { id },
    relations: ['accounts', 'accounts.transactions'], // chaje accounts + transactions
  });

  if (!client) throw new NotFoundException('Client non trouvé');

  // Si client gen accounts
  if (client.accounts && client.accounts.length > 0) {
    // Si accounts gen transactions
    const hasTransactions = client.accounts.some(
      (account) => account.transactions && account.transactions.length > 0,
    );

    if (hasTransactions) {
      throw new BadRequestException(
        'Impossible de supprimer ce client: certaines comptes ont des transactions',
      );
    }

    throw new BadRequestException(
      'Impossible de supprimer ce client: il possède des comptes',
    );
  }

  // Si pa gen accounts ni transactions → safe delete
  return this.clientRepo.remove(client);
}

}
