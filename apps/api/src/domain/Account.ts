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

  public isDefault(): boolean {
    return this.isMain;
  }
}
