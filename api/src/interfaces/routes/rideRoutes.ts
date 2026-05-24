import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { PrismaTransactionRepository } from '../../infra/repositories/PrismaTransactionRepository';
import { PrismaAccountRepository } from '../../infra/repositories/PrismaAccountRepository';
import { EmailRideService } from '../../services/EmailRideService';
import { TransactionService } from '../../services/TransactionService';
import { RideController } from '../controllers/RideController';
import { authMiddleware } from '../middleware/authMiddleware';

const router: Router = Router();

const prisma = new PrismaClient();
const transactionRepository = new PrismaTransactionRepository();
const accountRepository = new PrismaAccountRepository(prisma);
const transactionService = new TransactionService(transactionRepository);
const emailRideService = new EmailRideService();
const rideController = new RideController(emailRideService, transactionService, transactionRepository, accountRepository);

router.get('/', authMiddleware, rideController.fetchRides);
router.post('/', authMiddleware, rideController.importRides);

export default router;