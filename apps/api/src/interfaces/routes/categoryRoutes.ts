import { Router } from "express";
import { CategoryController } from "../controllers/CategoryController";
import { CategoryService } from "../../services/CategoryService";
import { PrismaCategoryRepository } from "../../infra/repositories/PrismaCategoryRepository";
import { authMiddleware } from "../middleware/authMiddleware";
import { validateRequest } from "../middleware/validateRequest";
import { CreateCategorySchema } from "../../domain/CategoryValidation";

const router: Router = Router();

// Dependency Injection
const categoryRepository = new PrismaCategoryRepository();
const categoryService = new CategoryService(categoryRepository);
const categoryController = new CategoryController(categoryService);

router.get("/", authMiddleware, categoryController.getCategories);
router.post("/", authMiddleware, validateRequest(CreateCategorySchema), categoryController.createCategory);

export default router;
