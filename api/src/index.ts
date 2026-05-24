import cookieParser from 'cookie-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import helmet from 'helmet';
import { errorMiddleware } from './interfaces/middleware/errorMiddleware';
import assetRoutes from './interfaces/routes/assetRoutes';
import authRoutes from './interfaces/routes/authRoutes';
import categoryRoutes from './interfaces/routes/categoryRoutes';
import dashboardRoutes from './interfaces/routes/dashboardRoutes';
import transactionRoutes from './interfaces/routes/transactionRoutes';
import accountRoutes from './interfaces/routes/accountRoutes';
import subeRoutes from './interfaces/routes/subeRoutes';
import rideRoutes from './interfaces/routes/rideRoutes';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

// 0. Request Logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// 1. CORS Middleware - should be first
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000', 'http://localhost:5173'],
  credentials: true,
}));

// 2. Security Middleware
app.use(helmet());

// 3. Parsers
app.use(express.json());
app.use(cookieParser());

// 4. API Routes
app.use('/auth', authRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/categories', categoryRoutes);
app.use('/assets', assetRoutes);
app.use('/transactions', transactionRoutes);
app.use('/accounts', accountRoutes);
app.use('/sube', subeRoutes);
app.use('/rides', rideRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 5. Error Handling Middleware
app.use(errorMiddleware);

app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});
