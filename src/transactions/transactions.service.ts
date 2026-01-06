import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transaction } from '../Entities/transaction.entity';
import { Account } from '../Entities/account.entity';

@Injectable()
export class TransactionsService {
  constructor(
    @InjectRepository(Transaction)
    private transactionRepo: Repository<Transaction>,
    @InjectRepository(Account)
    private accountRepo: Repository<Account>,
  ) {}

  // Dépôt
  async deposit(accountId: number, amount: number) {
    if (amount <= 0) throw new BadRequestException('Montant invalide');

    const account = await this.accountRepo.findOne({ where: { id: accountId } });
    if (!account) throw new NotFoundException('Compte non trouvé');

    account.balance += amount;
    await this.accountRepo.save(account);

    const transaction = this.transactionRepo.create({
      account,
      type: 'deposit',
      amount,
    });
    return this.transactionRepo.save(transaction);
  }

  // Retrait
  async Retrait(accountId: number, amount: number) {
    if (amount <= 0) throw new BadRequestException('Montant invalide');

    const account = await this.accountRepo.findOne({ where: { id: accountId } });
    if (!account) throw new NotFoundException('Compte non trouvé');

    if (account.balance < amount)
      throw new BadRequestException('Solde insuffisant');

    account.balance -= amount;
    await this.accountRepo.save(account);

    const transaction = this.transactionRepo.create({
      account,
      type: 'retrait',
      amount,
    });
    return this.transactionRepo.save(transaction);
  }

  async findAll() {
    return this.transactionRepo.find({ relations: ['account'] });
  }
}
