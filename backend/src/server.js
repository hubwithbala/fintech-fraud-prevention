import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import transactionRoutes from './routes/transactionRoutes.js';

const app = express();
app.use(express.json());

// Security: CORS & Rate Limiting
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000' }));
const apiLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.use('/api/', apiLimiter);

// Setup WebSockets for Admin Live Alerts
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });
app.set('io', io);

io.on('connection', (socket) => {
    console.log(`Admin Dashboard Connected: ${socket.id}`);
});

// Routes
app.use('/api/transactions', transactionRoutes);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`🚀 Gateway Server running on port ${PORT}`);
});