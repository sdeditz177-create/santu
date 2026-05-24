import express from 'express';
import { readDb } from '../services/jsonDb.js';

const router = express.Router();

router.get('/', async (_, res) => {
  const db = await readDb();
  const seriousLeads = db.leads.filter((l) => l.leadType === 'Serious').length;
  res.json({
    stats: {
      totalLeads: db.leads.length,
      seriousLeads,
      demoBookings: db.demoBookings.length,
      invoices: db.invoices.length
    },
    recentLeads: db.leads.slice(0, 5)
  });
});

export default router;
