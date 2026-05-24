import { Router } from "express";
import { TransactionController } from "../controllers/TransactionController";
import { TransactionService } from "../../services/TransactionService";
import { PrismaTransactionRepository } from "../../infra/repositories/PrismaTransactionRepository";
import { authMiddleware } from "../middleware/authMiddleware";
import { validateRequest } from "../middleware/validateRequest";
import { CreateTransactionSchema } from "../../domain/TransactionValidation";

const router: Router = Router();

const transactionRepository = new PrismaTransactionRepository();
const transactionService = new TransactionService(transactionRepository);
const transactionController = new TransactionController(transactionService);

router.get("/", authMiddleware, transactionController.getTransactions);
router.get("/search", authMiddleware, transactionController.searchTransactions);
router.get("/latest-date", authMiddleware, transactionController.getLatestDate);
router.post("/", authMiddleware, validateRequest(CreateTransactionSchema), transactionController.createTransaction);

export default router;
