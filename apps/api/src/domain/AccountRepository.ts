import { Account } from './Account';

export interface AccountRepository {
  findById(id: string): Promise<Account | null>;
  findByUserId(userId: string): Promise<Account[]>;
  findMainAccountByUserId(userId: string): Promise<Account | null>;
  create(account: Account): Promise<Account>;
  delete(id: string): Promise<void>;
  countByUserId(userId: string): Promise<number>;
  updateBalance(id: string, newBalance: number | string): Promise<Account>;
}
