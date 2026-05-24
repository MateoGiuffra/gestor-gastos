import { Router } from 'express';
import multer from 'multer';
import { SubeController } from '../controllers/SubeController';
import { SubeService } from '../../services/SubeService';
import { TransactionService } from '../../services/TransactionService';
import { PrismaTransactionRepository } from '../../infra/repositories/PrismaTransactionRepository';
import { authMiddleware } from '../middleware/authMiddleware';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype === 'application/pdf' || file.originalname.endsWith('.pdf')) {
      cb(null, true);
    } else {
      cb(new Error('Solo se permiten archivos PDF'));
    }
  },
});

const router: Router = Router();

const transactionRepository = new PrismaTransactionRepository();
const transactionService = new TransactionService(transactionRepository);
const subeService = new SubeService(transactionService, transactionRepository);
const subeController = new SubeController(subeService);

router.post(
  '/upload',
  authMiddleware,
  upload.single('file'),
  subeController.uploadPdf,
);

export default router;
