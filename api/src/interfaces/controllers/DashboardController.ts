import { Request, Response, NextFunction } from "express";
import { DashboardService } from "../../services/DashboardService";
import { CategoryType } from "@prisma/client";
import { HTTP_STATUS } from "../../constants/errorCodes";

export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  public getSummary = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = (req as any).user.id;
      const { type, period, startDate, endDate } = req.query;

      const summary = await this.dashboardService.getSummary({
        userId,
        type: type as CategoryType,
        period: period as string,
        startDate: startDate ? new Date(startDate as string) : undefined,
        endDate: endDate ? new Date(endDate as string) : undefined,
      });

      return res.status(HTTP_STATUS.OK).json({
        status: "success",
        data: summary,
      });
    } catch (error) {
      next(error);
    }
  };
}
