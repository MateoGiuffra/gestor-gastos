import { Decimal } from 'decimal.js';

export enum AccountType {
  CASH = 'CASH',
  BANK = 'BANK',
  WALLET = 'WALLET',
}

export class Account {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly name: string,
    public readonly type: AccountType,
    public readonly isMain: boolean,
    public readonly balance: Decimal,
    public readonly currency: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date
  ) {}

  public deposit(amount: Decimal): Account {
    return new Account(
      this.id, this.userId, this.name, this.type, this.isMain,
      this.balance.plus(amount),
      this.currency, this.createdAt, new Date()
    );
  }

  public withdraw(amount: Decimal): Account {
    return new Account(
      this.id, this.userId, this.name, this.type, this.isMain,
      this.balance.minus(amount),
      this.currency, this.createdAt, new Date()
    );
  }

  public isOwner(userId: string): boolean {
    return this.userId === userId;
  }
}
