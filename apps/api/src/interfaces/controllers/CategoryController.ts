import { Request, Response, NextFunction } from "express";
import { CategoryService } from "../../services/CategoryService";
import { HTTP_STATUS } from "../../constants/errorCodes";
import { RESPONSE_STATUS } from "../../constants/auth";

export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  public getCategories = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = (req as any).user;
      const categories = await this.categoryService.getCategories(user.userId);

      return res.status(HTTP_STATUS.OK).json({
        status: RESPONSE_STATUS.SUCCESS,
        data: categories,
      });
    } catch (error) {
      next(error);
    }
  };

  public createCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = (req as any).user;
      const category = await this.categoryService.createCategory(user.userId, req.body);

      return res.status(HTTP_STATUS.CREATED).json({
        status: RESPONSE_STATUS.SUCCESS,
        data: category,
      });
    } catch (error) {
      next(error);
    }
  };
}
