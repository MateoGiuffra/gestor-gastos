import { v4 as uuidv4 } from 'uuid';
import { AccountRepository, AccountData, CreateAccountData } from '../domain/AccountRepository';
import { AccountCannotBeDeletedException, AccountNotFoundException } from '../domain/exceptions/DomainExceptions';
import { AccountType } from '../domain/Account';
import { prisma } from '../infra/prisma';

export interface CreateAccountInput {
  name: string;
  type?: string;
  initialBalance?: number;
}

const DEFAULT_ACCOUNT_TYPE = 'CASH';

export class AccountService {
  constructor(private readonly accountRepository: AccountRepository) {}

  async getAccounts(userId: string): Promise<AccountData[]> {
    let accounts = await this.accountRepository.findByUser(userId);
    if (accounts.length === 0) {
      accounts = [await this.createDefaultAccount(userId)];
    }
    return accounts;
  }

  async createDefaultAccount(userId: string): Promise<AccountData> {
    return this.createAccount(userId, { name: 'Principal', type: 'CASH' }, true);
  }

  async createAccount(
    userId: string,
    input: CreateAccountInput,
    isMain = false
  ): Promise<AccountData> {
    const accountData: CreateAccountData = {
      id: uuidv4(),
      userId,
      name: input.name,
      type: (input.type as AccountType) || AccountType.CASH,
      isMain,
      balance: 0,
      currency: 'ARS',
    };

    const account = await this.accountRepository.createRaw(accountData);

    if (input.initialBalance && input.initialBalance !== 0) {
      await this.createInitialBalanceTransaction(account.id, input.initialBalance);
    }

    return account;
  }

  async deleteAccount(userId: string, accountId: string): Promise<void> {
    const accounts = await this.accountRepository.findByUser(userId);
    const target = accounts.find((a) => a.id === accountId);

    if (!target) {
      throw new AccountNotFoundException(accountId);
    }

    if (target.isMain) {
      throw new AccountCannotBeDeletedException('No puedes eliminar la cuenta principal');
    }

    if (accounts.length <= 1) {
      throw new AccountCannotBeDeletedException('Debes mantener al menos una cuenta activa');
    }

    await this.accountRepository.delete(accountId);
  }

  private async createInitialBalanceTransaction(accountId: string, amount: number): Promise<void> {
    const initialCategory = await prisma.category.findFirst({
      where: {
        type: amount > 0 ? 'INCOME' : 'EXPENSE',
        userId: null,
      },
    });

    if (!initialCategory) return;

    const absAmount = Math.abs(amount);
    await prisma.$transaction(async (tx) => {
      await tx.transaction.create({
        data: {
          accountId,
          categoryId: initialCategory.id,
          amount: absAmount,
          date: new Date(),
          description: 'Saldo inicial',
        },
      });
      await tx.financialAccount.update({
        where: { id: accountId },
        data: { balance: amount },
      });
    });
  }
}
