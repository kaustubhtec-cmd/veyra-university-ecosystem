import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

import { seedDatabaseIfEmpty } from './db/seed.js';
import authRoutes from './routes/auth.js';
import publicRoutes from './routes/public.js';
import studentRoutes from './routes/student.js';
import facultyRoutes from './routes/faculty.js';
import adminRoutes from './routes/admin.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize relational database & seed if empty
seedDatabaseIfEmpty();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }));
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json({ limit: '5mb' }));
app.use(cookieParser());

// Serve uploaded media files
const uploadsDir = process.env.VERCEL ? '/tmp/veyra-uploads' : path.resolve(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
app.use('/uploads', express.static(uploadsDir));

// Health check
app.get('/api/health', (_, res) => {
  res.json({ status: 'ok', platform: 'VEYRA University of Engineering & Technology', version: '2.0.0' });
});

// Mount API routes
app.use('/api/auth', authRoutes);
app.use('/api', publicRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/faculty-portal', facultyRoutes);
app.use('/api/admin', adminRoutes);

// Serve built React frontend in production/unified mode
const clientDist = path.resolve(__dirname, '../../client/dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('/{*splat}', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) return next();
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

app.use((err, _req, res, _next) => {
  console.error('[VEYRA SERVER ERROR]', err);
  res.status(500).json({ error: 'Internal server error. Please try again.' });
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`\n✨ VEYRA University Ecosystem Server running at http://localhost:${PORT}\n`);
  });
}

export default app;
