import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { readDb, updateDb } from '../services/jsonDb.js';

const router = express.Router();

router.get('/', async (_, res) => {
  const db = await readDb();
  res.json(db.demoBookings);
});

router.post('/', async (req, res) => {
  const booking = { id: uuidv4(), ...req.body, createdAt: new Date().toISOString() };
  await updateDb((db) => ({ ...db, demoBookings: [booking, ...db.demoBookings] }));
  res.status(201).json(booking);
});

export default router;
