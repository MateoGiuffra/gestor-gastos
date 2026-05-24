import { Request, Response } from "express";
import { DashboardService } from "../../services/DashboardService";
import { CategoryType } from "@prisma/client";
import { asyncHandler } from "../../lib/asyncHandler";

export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  public getSummary = asyncHandler(async (req: Request, res: Response) => {
    const userId = (req as any).user.id;
    const { type, period, startDate, endDate } = req.query;

    const summary = await this.dashboardService.getSummary({
      userId,
      type: type as CategoryType,
      period: period as string,
      startDate: startDate ? new Date(startDate as string) : undefined,
      endDate: endDate ? new Date(endDate as string) : undefined,
    });

    return res.json(summary);
  });
}
