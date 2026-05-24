# Vidyartha Career Institute - AI Coaching Center Management System

Premium full-stack SaaS-style platform for admissions growth via WhatsApp AI automation.

## Stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Storage: JSON database (`backend/data/db.json`)
- WhatsApp: Twilio webhook (`/api/whatsapp/webhook`)
- AI: OpenAI-ready counsellor engine

## Modules
- Dashboard with analytics cards and recent leads
- Lead Management with Serious/Casual classification
- Demo Class Scheduler
- AI Chat Simulator (WhatsApp-like)
- Invoice list + printable receipts
- Settings (courses, fees, prompt, contact)

## Setup
### 1) Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

### 2) Frontend
```bash
cd frontend
npm install
npm run dev
```

## Environment Variables
Use `backend/.env.example`:
- `OPENAI_API_KEY`, `OPENAI_MODEL`
- `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_WHATSAPP_NUMBER`
- `PORT`, `FRONTEND_URL`

## Twilio Webhook
Configure Twilio WhatsApp Sandbox inbound webhook to:
`https://your-domain.com/api/whatsapp/webhook`

## Folder Structure
- `frontend/` React app
- `backend/` Express API + AI + Twilio
- `components/` shared placeholder
- `routes/` shared placeholder
- `data/` shared placeholder
- `services/` shared placeholder

## Notes
- JSON storage is upgrade-ready for MongoDB/Postgres via service abstraction in `jsonDb.js`.
- AI prompt in `aiService.js` enforces warm Hinglish counsellor conversion flow.
