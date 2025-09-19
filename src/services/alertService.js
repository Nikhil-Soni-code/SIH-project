import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import schedule from 'node-schedule';
import twilio from 'twilio';
import { User } from '../models/User.js';
import { config } from '../config/env.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function loadOutbreaks() {
	const file = path.join(__dirname, '..', 'data', 'outbreaks.json');
	try {
		return JSON.parse(fs.readFileSync(file, 'utf-8'));
	} catch {
		return [];
	}
}

const client = () =>
	config.twilio.accountSid && config.twilio.authToken
		? twilio(config.twilio.accountSid, config.twilio.authToken)
		: null;

export function startOutbreakAlerts() {
	// Check every 5 minutes for scheduled alerts in mock file
	schedule.scheduleJob('*/5 * * * *', async () => {
		try {
			const outbreaks = loadOutbreaks();
			const now = Date.now();
			const active = outbreaks.filter(o => new Date(o.alertAt).getTime() <= now && !o.sent);
			for (const ob of active) {
				await broadcastAlert(ob);
				ob.sent = true;
			}
			// Persist back to file for demo simplicity
			const file = path.join(__dirname, '..', 'data', 'outbreaks.json');
			fs.writeFileSync(file, JSON.stringify(outbreaks, null, 2));
		} catch (e) {
			// eslint-disable-next-line no-console
			console.error('Outbreak alert scheduler error:', e.message);
		}
	});
}

async function broadcastAlert(outbreak) {
	const twilioClient = client();
	const users = await User.find({});
	for (const u of users) {
		const to = u.phone.startsWith('whatsapp:') ? u.phone : `whatsapp:${u.phone}`;
		const body = `[ALERT] ${outbreak.title}: ${outbreak.message}`;
		if (twilioClient) {
			try {
				await twilioClient.messages.create({ from: config.twilio.whatsappNumber, to, body });
			} catch (e) {
				// eslint-disable-next-line no-console
				console.error('Alert send failed', e.message);
			}
		}
	}
}


