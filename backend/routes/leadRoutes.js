import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { readDb, updateDb } from '../services/jsonDb.js';
import { classifyLead } from '../services/classifierService.js';

const router = express.Router();

router.get('/', async (_, res) => {
  const db = await readDb();
  res.json(db.leads);
});

router.post('/', async (req, res) => {
  const payload = req.body;
  const lead = {
    id: uuidv4(),
    studentName: payload.studentName,
    parentName: payload.parentName,
    phone: payload.phone,
    interestedCourse: payload.interestedCourse,
    class: payload.class,
    status: payload.status || 'New',
    leadType: classifyLead({ ...payload, className: payload.class, message: payload.notes || '' }),
    createdAt: new Date().toISOString()
  };
  await updateDb((db) => ({ ...db, leads: [lead, ...db.leads] }));
  res.status(201).json(lead);
});

export default router;
