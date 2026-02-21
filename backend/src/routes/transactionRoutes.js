import express from 'express';
import { processPayment } from '../controllers/transactionController.js';

const router = express.Router();

// Route: POST /api/transactions/process
// We map this to the controller we wrote in the previous step
router.post('/process', processPayment);

export default router;