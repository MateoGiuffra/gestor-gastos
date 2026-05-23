import { AccountType } from "@prisma/client";

export interface FinancialAccountData {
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

export interface FinancialAccountRepository {
  findByUser(userId: string): Promise<FinancialAccountData[]>;
}
