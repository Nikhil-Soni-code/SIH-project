# Swasthya Sathi - AI Health Chatbot (Local MVP)

Run locally for hackathon demo.

## Setup
- Install Node 18+ and MongoDB (local).
- Copy `.env` (already created) and set Twilio credentials if you want real WhatsApp/SMS.
- Install deps: `npm install`
- Start: `npm run dev`

## Twilio Webhook (WhatsApp Sandbox)
- Set webhook URL to `http://localhost:5000/webhook/twilio`
- Sandbox From: `whatsapp:+14155238886`

## Demo messages
- "Hello"
- "Symptoms of malaria"
- "Prevention for TB"
- "Vaccination schedule"
- "Set reminder"
- "ASHA help"

## Data storage
- MongoDB collections: users, message logs, reminders.

## Schedulers
- Reminders: runs every minute.
- Outbreak alerts: checks every 5 minutes using `src/data/outbreaks.json`.

## Languages
- English (en), Hindi (hi), Odia (or).
