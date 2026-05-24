import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { readDb, updateDb } from '../services/jsonDb.js';

const router = express.Router();

router.get('/', async (_, res) => {
  const db = await readDb();
  res.json(db.invoices);
});

router.post('/', async (req, res) => {
  const invoice = {
    id: uuidv4(),
    invoiceNumber: `VCI-${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString()
  };
  await updateDb((db) => ({ ...db, invoices: [invoice, ...db.invoices] }));
  res.status(201).json(invoice);
});

export default router;
