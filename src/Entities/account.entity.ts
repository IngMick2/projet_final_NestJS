import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { Client } from './client.entity';
import { Transaction } from './transaction.entity';

@Entity('accounts')
export class Account {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Client, (client) => client.accounts, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'client_id' })
  client: Client;

  @Column({ type: 'float', default: 0 })
  balance: number;

  @CreateDateColumn()
  created_at: Date;

  // Ajoute relation ak transactions
  @OneToMany(() => Transaction, (transaction) => transaction.account)
  transactions: Transaction[];
}
