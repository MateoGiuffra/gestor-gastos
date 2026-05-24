import { Router } from "express";
import { DashboardController } from "../controllers/DashboardController";
import { DashboardService } from "../../services/DashboardService";
import { PrismaTransactionRepository } from "../../infra/repositories/PrismaTransactionRepository";
import { authMiddleware } from "../middleware/authMiddleware";

const router: Router = Router();

// Dependency Injection
const transactionRepository = new PrismaTransactionRepository();
const dashboardService = new DashboardService(transactionRepository);
const dashboardController = new DashboardController(dashboardService);

router.get("/summary", authMiddleware, dashboardController.getSummary);

export default router;
