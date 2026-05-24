import { Request, Response } from "express";
import { CategoryService } from "../../services/CategoryService";
import { asyncHandler } from "../../lib/asyncHandler";

export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  public getCategories = asyncHandler(async (req: Request, res: Response) => {
    const user = (req as any).user;
    const categories = await this.categoryService.getCategories(user.id);
    return res.json(categories);
  });

  public createCategory = asyncHandler(async (req: Request, res: Response) => {
    const user = (req as any).user;
    const category = await this.categoryService.createCategory(user.id, req.body);
    return res.status(201).json(category);
  });
}
