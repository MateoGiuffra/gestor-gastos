import { PrismaClient } from '@prisma/client';
import { Account, AccountType } from '../../domain/Account';
import { AccountRepository, AccountData, CreateAccountData } from '../../domain/AccountRepository';
import { Decimal } from 'decimal.js';

export class PrismaAccountRepository implements AccountRepository {
  constructor(private prisma: PrismaClient) {}

  private mapToDomain(record: any): Account {
    return new Account(
      record.id,
      record.userId,
      record.name,
      record.type as AccountType,
      record.isMain,
      new Decimal(record.balance.toString()),
      record.currency,
      record.createdAt,
      record.updatedAt
    );
  }

  private mapToData(record: any): AccountData {
    return {
      ...record,
      balance: Number(record.balance),
    };
  }

  async findById(id: string): Promise<Account | null> {
    const record = await this.prisma.financialAccount.findUnique({
      where: { id },
    });
    return record ? this.mapToDomain(record) : null;
  }

  async findByUserId(userId: string): Promise<Account[]> {
    const records = await this.prisma.financialAccount.findMany({
      where: { userId },
      orderBy: [
        { isMain: 'desc' },
        { createdAt: 'asc' }
      ]
    });
    return records.map(this.mapToDomain);
  }

  async findByUser(userId: string): Promise<AccountData[]> {
    const records = await this.prisma.financialAccount.findMany({
      where: { userId },
      orderBy: [
        { isMain: 'desc' },
        { createdAt: 'asc' },
      ],
    });
    return records.map(this.mapToData);
  }

  async findMainAccountByUserId(userId: string): Promise<Account | null> {
    const record = await this.prisma.financialAccount.findFirst({
      where: { userId, isMain: true },
    });
    return record ? this.mapToDomain(record) : null;
  }

  async create(account: Account): Promise<Account> {
    const record = await this.prisma.financialAccount.create({
      data: {
        id: account.id,
        userId: account.userId,
        name: account.name,
        type: account.type,
        isMain: account.isMain,
        balance: account.balance,
        currency: account.currency,
      },
    });
    return this.mapToDomain(record);
  }

  async createRaw(data: CreateAccountData): Promise<AccountData> {
    const record = await this.prisma.financialAccount.create({
      data: {
        id: data.id,
        userId: data.userId,
        name: data.name,
        type: data.type,
        isMain: data.isMain,
        balance: data.balance,
        currency: data.currency,
      },
    });
    return this.mapToData(record);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.financialAccount.delete({
      where: { id },
    });
  }

  async countByUserId(userId: string): Promise<number> {
    return this.prisma.financialAccount.count({
      where: { userId },
    });
  }

  async updateBalance(id: string, newBalance: number | string): Promise<Account> {
    const record = await this.prisma.financialAccount.update({
      where: { id },
      data: { balance: new Decimal(newBalance) },
    });
    return this.mapToDomain(record);
  }
}
