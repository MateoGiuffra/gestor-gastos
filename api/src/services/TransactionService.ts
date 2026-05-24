import { CreateTransactionInput } from "../domain/TransactionValidation";
import { PaginatedTransactions, TransactionData, TransactionFilters, TransactionRepository, TransactionWithTags } from "../domain/TransactionRepository";

export class TransactionService {
  constructor(
    private readonly transactionRepository: TransactionRepository,
  ) {}

  async createTransaction(userId: string, data: CreateTransactionInput): Promise<TransactionData> {
    return this.transactionRepository.create({
      ...data,
      userId,
      date: new Date(data.date),
    });
  }

  async getLatestDate(userId: string): Promise<Date | null> {
    return this.transactionRepository.findLatestDate(userId);
  }

  async getTransactions(filters: {
    userId: string;
    startDate: Date;
    endDate: Date;
    type?: 'EXPENSE' | 'INCOME';
  }): Promise<TransactionWithTags[]> {
    return this.transactionRepository.getTransactions(filters);
  }

  async getTransactionsPaginated(filters: TransactionFilters): Promise<PaginatedTransactions> {
    return this.transactionRepository.getTransactionsPaginated(filters);
  }
}
