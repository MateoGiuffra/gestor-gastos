import cookieParser from 'cookie-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import helmet from 'helmet';
import { errorMiddleware } from './interfaces/middleware/errorMiddleware';
import { responseEnvelope } from './interfaces/middleware/responseEnvelope';
import { requestLogger } from './interfaces/middleware/requestLogger';
import assetRoutes from './interfaces/routes/assetRoutes';
import authRoutes from './interfaces/routes/authRoutes';
import categoryRoutes from './interfaces/routes/categoryRoutes';
import dashboardRoutes from './interfaces/routes/dashboardRoutes';
import transactionRoutes from './interfaces/routes/transactionRoutes';
import accountRoutes from './interfaces/routes/accountRoutes';
import subeRoutes from './interfaces/routes/subeRoutes';
import rideRoutes from './interfaces/routes/rideRoutes';
import tagRoutes from './interfaces/routes/tagRoutes';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000', 'http://localhost:5173'],
  credentials: true,
}));

app.use(helmet());
app.use(express.json());
app.use(cookieParser());

app.use(requestLogger);
app.use(responseEnvelope);

app.use('/auth', authRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/categories', categoryRoutes);
app.use('/assets', assetRoutes);
app.use('/transactions', transactionRoutes);
app.use('/accounts', accountRoutes);
app.use('/sube', subeRoutes);
app.use('/rides', rideRoutes);
app.use('/tags', tagRoutes);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use(errorMiddleware);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
