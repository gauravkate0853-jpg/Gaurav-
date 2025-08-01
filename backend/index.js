import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import connectdb from './config/db.js';
import userRouter from './routes/user.routes.js';
import useRouter from './routes/use.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Required for __dirname in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: 'https://virtualassistance-1-frontend.onrender.com',
  credentials: true,
}));

// API Routes
app.use('/api/auth', userRouter);
app.use('/api/user', useRouter);

// Serve static files from dist (for frontend)
app.use(express.static(path.join(__dirname, 'dist')));

// Catch-all route to serve frontend (React SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  connectdb();
  console.log(`✅ Server is running on port ${PORT}`);
});
