import twilio from 'twilio';
import { config } from '../config/env.js';

export async function sendWhatsApp(to, body) {
	const { accountSid, authToken, whatsappNumber } = config.twilio;
	if (!accountSid || !authToken) {
		// eslint-disable-next-line no-console
		console.warn('Twilio credentials missing; skipping send.');
		return;
	}
	try {
		const client = twilio(accountSid, authToken);
		const formatted = to.startsWith('whatsapp:') ? to : `whatsapp:${to}`;
		return await client.messages.create({ from: whatsappNumber, to: formatted, body });
	} catch (e) {
		// eslint-disable-next-line no-console
		console.error('Twilio send error:', e.message);
	}
}


