import { Router } from "express";
import { AuthController } from "../controllers/AuthController";
import { AuthService } from "../../services/AuthService";
import { AccountService } from "../../services/AccountService";
import { PrismaUserRepository } from "../../infra/repositories/PrismaUserRepository";
import { PrismaFinancialAccountRepository } from "../../infra/repositories/PrismaFinancialAccountRepository";
import { validateRequest } from "../middleware/validateRequest";
import { registerSchema, loginSchema } from "../validators/authValidators";
import { authMiddleware } from "../middleware/authMiddleware";

const router: Router = Router();

// Dependency Injection
const userRepository = new PrismaUserRepository();
const accountRepository = new PrismaFinancialAccountRepository();
const accountService = new AccountService(accountRepository);
const authService = new AuthService(userRepository, accountService);
const authController = new AuthController(authService);

/**
 * @route POST /api/auth/register
 * @desc Register a new user
 * @access Public
 */
router.post(
  "/register",
  validateRequest(registerSchema),
  authController.register
);

/**
 * @route POST /api/auth/login
 * @desc Login a user
 * @access Public
 */
router.post("/login", validateRequest(loginSchema), authController.login);

/**
 * @route GET /api/auth/me
 * @desc Get current user profile
 * @access Private
 */
router.get("/me", authMiddleware, authController.me);

/**
 * @route POST /api/auth/logout
 * @desc Logout user
 * @access Private
 */
router.post("/logout", authMiddleware, authController.logout);

export default router;
