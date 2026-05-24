import { Router } from 'express';
import { PrismaTransactionRepository } from '../../infra/repositories/PrismaTransactionRepository';
import { EmailRideService } from '../../services/EmailRideService';
import { TransactionService } from '../../services/TransactionService';
import { RideController } from '../controllers/RideController';
import { authMiddleware } from '../middleware/authMiddleware';

const router: Router = Router();

const transactionRepository = new PrismaTransactionRepository();
const transactionService = new TransactionService(transactionRepository);
const emailRideService = new EmailRideService();
const rideController = new RideController(emailRideService, transactionService);

router.get('/fetch', rideController.fetchRides);
router.post('/create-all', authMiddleware, rideController.createAllRides);

export default router;
