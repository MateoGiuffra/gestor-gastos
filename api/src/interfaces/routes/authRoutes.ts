import { Router } from "express";
import { AuthController } from "../controllers/AuthController";
import { AuthService } from "../../services/AuthService";
import { AccountService } from "../../services/AccountService";
import { PrismaUserRepository } from "../../infra/repositories/PrismaUserRepository";
import { PrismaAccountRepository } from "../../infra/repositories/PrismaAccountRepository";
import { PrismaClient } from "@prisma/client";
import { validateRequest } from "../middleware/validateRequest";
import { registerSchema, loginSchema } from "../validators/authValidators";
import { authMiddleware } from "../middleware/authMiddleware";

const router: Router = Router();

const prisma = new PrismaClient();
const userRepository = new PrismaUserRepository();
const accountRepository = new PrismaAccountRepository(prisma);
const accountService = new AccountService(accountRepository);
const authService = new AuthService(userRepository, accountService);
const authController = new AuthController(authService);

router.post("/register", validateRequest(registerSchema), authController.register);
router.post("/login", validateRequest(loginSchema), authController.login);
router.get("/me", authMiddleware, authController.me);
router.post("/logout", authMiddleware, authController.logout);

export default router;
