import express from 'express';
import { generateCounsellorReply } from '../services/aiService.js';

const router = express.Router();

router.post('/simulate', async (req, res) => {
  const { message, history = [] } = req.body;
  const reply = await generateCounsellorReply(message, history);
  res.json({ reply });
});

export default router;
