import { CategoryType } from "@prisma/client";
import { 
  startOfDay, endOfDay, 
  startOfWeek, endOfWeek, 
  startOfMonth, endOfMonth, 
  startOfYear, endOfYear,
  format
} from "date-fns";
import { es } from "date-fns/locale";
import { TransactionRepository } from "../domain/TransactionRepository";

export interface DashboardSummaryDTO {
  totalAmount: number;
  currency: string;
  period: {
    label: string;
    startDate: Date;
    endDate: Date;
  };
  categories: Array<{
    id: string;
    name: string;
    icon: string | null;
    amount: number;
    percentage: number;
    count: number;
  }>;
}

export class DashboardService {
  constructor(private readonly transactionRepository: TransactionRepository) {}

  async getSummary(params: {
    userId: string;
    type: CategoryType;
    period: string;
    startDate?: Date;
    endDate?: Date;
  }): Promise<DashboardSummaryDTO> {
    const { start, end, label } = this.calculateRange(params.period, params.startDate, params.endDate);
    
    const rows = await this.transactionRepository.getDashboardSummary({
      userId: params.userId,
      type: params.type,
      startDate: start,
      endDate: end
    });

    const totalAmount = rows.reduce((sum, row) => sum + row.amount, 0);

    return {
      totalAmount,
      currency: "ARS",
      period: {
        label,
        startDate: start,
        endDate: end
      },
      categories: rows.map(r => ({
        id: r.categoryId,
        name: r.categoryName,
        icon: r.categoryIcon,
        amount: r.amount,
        percentage: totalAmount > 0 ? Number(((r.amount / totalAmount) * 100).toFixed(2)) : 0,
        count: r.count
      }))
    };
  }

  private calculateRange(period: string, customStart?: Date, customEnd?: Date) {
    const now = new Date();
    let start: Date;
    let end: Date;
    let label: string;

    const capitalizedPeriod = period.toUpperCase();

    switch (capitalizedPeriod) {
      case 'DAY':
        start = startOfDay(now);
        end = endOfDay(now);
        label = format(now, "eeee, d 'de' MMMM", { locale: es });
        break;
      case 'WEEK':
        start = startOfWeek(now, { weekStartsOn: 1 });
        end = endOfWeek(now, { weekStartsOn: 1 });
        label = `Semana ${format(start, 'd')} - ${format(end, 'd')} de ${format(end, 'MMMM', { locale: es })}`;
        break;
      case 'YEAR':
        start = startOfYear(now);
        end = endOfYear(now);
        label = format(now, 'yyyy');
        break;
      case 'CUSTOM':
        if (customStart && customEnd) {
          start = startOfDay(customStart);
          end = endOfDay(customEnd);
          label = `${format(start, 'dd/MM/yy')} - ${format(end, 'dd/MM/yy')}`;
        } else {
          start = startOfMonth(now);
          end = endOfMonth(now);
          label = format(now, 'MMMM yyyy', { locale: es });
        }
        break;
      case 'MONTH':
      default:
        start = startOfMonth(now);
        end = endOfMonth(now);
        label = format(now, 'MMMM yyyy', { locale: es });
        break;
    }

    return { start, end, label };
  }
}
