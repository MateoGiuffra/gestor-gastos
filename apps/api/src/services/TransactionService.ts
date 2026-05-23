import { CreateTransactionInput } from "../domain/TransactionValidation";
import { TransactionRepository, TransactionData } from "../domain/TransactionRepository";

export class TransactionService {
  constructor(private readonly transactionRepository: TransactionRepository) {}

  async createTransaction(userId: string, data: CreateTransactionInput): Promise<TransactionData> {
    return this.transactionRepository.create({
      ...data,
      userId,
      date: new Date(data.date)
    });
  }

  async getLatestDate(userId: string): Promise<Date | null> {
    return this.transactionRepository.findLatestDate(userId);
  }
}
