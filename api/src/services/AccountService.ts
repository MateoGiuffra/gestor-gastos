import { v4 as uuidv4 } from 'uuid';
import { FinancialAccountRepository, FinancialAccountData } from '../domain/FinancialAccountRepository';
import { prisma } from '../infra/prisma';
import { AccountCannotBeDeletedException, AccountNotFoundException } from '../domain/exceptions/DomainExceptions';
import { Decimal } from 'decimal.js';

export interface CreateAccountInput {
  name: string;
  type?: string;
  initialBalance?: number;
}

export class AccountService {
  constructor(private readonly accountRepository: FinancialAccountRepository) {}

  async getAccounts(userId: string): Promise<FinancialAccountData[]> {
    return this.accountRepository.findByUser(userId);
  }

  async createDefaultAccount(userId: string): Promise<FinancialAccountData> {
    return this.createAccount(userId, { name: 'Principal', type: 'CASH' }, true);
  }

  async createAccount(
    userId: string,
    input: CreateAccountInput,
    isMain = false
  ): Promise<FinancialAccountData> {
    const accountId = uuidv4();
    const accountType = (input.type as any) || 'CASH';

    const account = await prisma.financialAccount.create({
      data: {
        id: accountId,
        userId,
        name: input.name,
        type: accountType,
        isMain,
        balance: 0,
        currency: 'ARS',
      },
    });

    // If an initial balance is provided, create an adjustment transaction
    if (input.initialBalance && input.initialBalance !== 0) {
      const initialCategory = await prisma.category.findFirst({
        where: {
          type: input.initialBalance > 0 ? 'INCOME' : 'EXPENSE',
          userId: null, // system/global category
        },
      });

      if (initialCategory) {
        const amount = Math.abs(input.initialBalance);
        await prisma.$transaction(async (tx) => {
          await tx.transaction.create({
            data: {
              accountId,
              categoryId: initialCategory.id,
              amount,
              date: new Date(),
              description: 'Saldo inicial',
            },
          });
          await tx.financialAccount.update({
            where: { id: accountId },
            data: { balance: new Decimal(input.initialBalance!) },
          });
        });
      }
    }

    return {
      ...account,
      balance: Number(account.balance),
    };
  }

  async deleteAccount(userId: string, accountId: string): Promise<void> {
    const accounts = await this.accountRepository.findByUser(userId);
    const target = accounts.find((a) => a.id === accountId);

    if (!target) {
      throw new AccountNotFoundException(accountId);
    }

    if ((target as any).isMain) {
      throw new AccountCannotBeDeletedException('No puedes eliminar la cuenta principal');
    }

    if (accounts.length <= 1) {
      throw new AccountCannotBeDeletedException('Debes mantener al menos una cuenta activa');
    }

    await prisma.financialAccount.delete({ where: { id: accountId } });
  }
}
