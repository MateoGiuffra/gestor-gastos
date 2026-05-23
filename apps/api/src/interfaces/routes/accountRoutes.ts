import { Router } from "express";
import { AccountController } from "../controllers/AccountController";
import { AccountService } from "../../services/AccountService";
import { PrismaFinancialAccountRepository } from "../../infra/repositories/PrismaFinancialAccountRepository";
import { authMiddleware } from "../middleware/authMiddleware";

const router: Router = Router();

// Dependency Injection
const accountRepository = new PrismaFinancialAccountRepository();
const accountService = new AccountService(accountRepository);
const accountController = new AccountController(accountService);

router.get("/", authMiddleware, accountController.getAccounts);
router.post("/", authMiddleware, accountController.createAccount);
router.delete("/:id", authMiddleware, accountController.deleteAccount);

export default router;
