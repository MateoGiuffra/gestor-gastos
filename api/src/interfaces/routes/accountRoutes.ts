import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { AccountController } from "../controllers/AccountController";
import { AccountService } from "../../services/AccountService";
import { PrismaAccountRepository } from "../../infra/repositories/PrismaAccountRepository";
import { authMiddleware } from "../middleware/authMiddleware";

const router: Router = Router();

const prisma = new PrismaClient();
const accountRepository = new PrismaAccountRepository(prisma);
const accountService = new AccountService(accountRepository);
const accountController = new AccountController(accountService);

router.get("/", authMiddleware, accountController.getAccounts);
router.post("/", authMiddleware, accountController.createAccount);
router.delete("/:id", authMiddleware, accountController.deleteAccount);

export default router;
