import { Account, AccountType } from './Account';

export interface AccountData {
  id: string;
  name: string;
  type: AccountType;
  balance: number;
  currency: string;
  userId: string;
  isMain: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateAccountData {
  id: string;
  userId: string;
  name: string;
  type: AccountType;
  isMain: boolean;
  balance: number;
  currency: string;
}

export interface AccountRepository {
  findById(id: string): Promise<Account | null>;
  findByUserId(userId: string): Promise<Account[]>;
  findByUser(userId: string): Promise<AccountData[]>;
  findMainAccountByUserId(userId: string): Promise<Account | null>;
  create(account: Account): Promise<Account>;
  createRaw(data: CreateAccountData): Promise<AccountData>;
  delete(id: string): Promise<void>;
  countByUserId(userId: string): Promise<number>;
  updateBalance(id: string, newBalance: number | string): Promise<Account>;
}
