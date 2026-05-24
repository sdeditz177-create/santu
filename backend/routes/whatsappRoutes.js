import express from 'express';
import twilio from 'twilio';
import { generateCounsellorReply } from '../services/aiService.js';

const router = express.Router();

router.post('/webhook', async (req, res) => {
  const incoming = req.body.Body || '';
  const reply = await generateCounsellorReply(incoming, []);
  const twiml = new twilio.twiml.MessagingResponse();
  twiml.message(reply);
  res.type('text/xml').send(twiml.toString());
});

export default router;
