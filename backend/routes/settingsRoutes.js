import express from 'express';
import { readDb, updateDb } from '../services/jsonDb.js';

const router = express.Router();

router.get('/', async (_, res) => {
  const db = await readDb();
  res.json(db.settings);
});

router.put('/', async (req, res) => {
  const settings = req.body;
  await updateDb((db) => ({ ...db, settings }));
  res.json(settings);
});

export default router;
