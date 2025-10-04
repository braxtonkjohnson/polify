import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import authRoutes from './routes/authRoutes';
import dashboardRoutes from './routes/dashboardRoutes';
import healthRoutes from './routes/healthRoutes';
import onboardingRoutes from './routes/onboardingRoutes';

const app = express();
const PORT = process.env.PORT || 3001;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://indigo:indigo@cluster0.4addy.mongodb.net/polify_dev';

// Connect to MongoDB
mongoose.connect(MONGODB_URI)
  .then(() => console.log('MongoDB Connected: cluster0-shard-00-00.4addy.mongodb.net'))
  .catch(err => console.error('MongoDB connection error:', err));

// CORS configuration - Allow all origins for development
const corsOptions = {
  origin: true, // Allow all origins in development
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};
app.use(cors(corsOptions));

// Middleware
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/health', healthRoutes);
app.use('/api/onboarding', onboardingRoutes);

// Start server
app.listen(PORT, '0.0.0.0', () => { // Listen on all network interfaces
  console.log(`�� Polify API server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health/health`);
  console.log(`🌐 Network access: http://192.168.1.89:${PORT}/api/health/health`);
});
