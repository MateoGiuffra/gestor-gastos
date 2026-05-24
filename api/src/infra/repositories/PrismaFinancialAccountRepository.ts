import { FinancialAccountRepository, FinancialAccountData } from "../../domain/FinancialAccountRepository";
import { prisma } from "../prisma";

export class PrismaFinancialAccountRepository implements FinancialAccountRepository {
  async findByUser(userId: string): Promise<FinancialAccountData[]> {
    const accounts = await prisma.financialAccount.findMany({
      where: { userId },
      orderBy: [
        { isMain: 'desc' },
        { createdAt: 'asc' },
      ],
    });

    return accounts.map(acc => ({
      ...acc,
      balance: Number(acc.balance),
    }));
  }
}
