import schedule from 'node-schedule';
import twilio from 'twilio';
import { Reminder } from '../models/Reminder.js';
import { config } from '../config/env.js';

const client = () =>
	config.twilio.accountSid && config.twilio.authToken
		? twilio(config.twilio.accountSid, config.twilio.authToken)
		: null;

export function startReminderScheduler() {
	// Runs every minute to check due reminders
	schedule.scheduleJob('*/1 * * * *', async () => {
		try {
			const now = new Date();
			const due = await Reminder.find({ sent: false, scheduleAt: { $lte: now } }).limit(20);
			for (const r of due) {
				await sendReminder(r);
			}
		} catch (e) {
			// eslint-disable-next-line no-console
			console.error('Reminder scheduler error:', e.message);
		}
	});
}

export async function sendReminder(reminder) {
	try {
		const twilioClient = client();
		const text = `Reminder: ${reminder.description}`;
		if (twilioClient) {
			await twilioClient.messages.create({
				from: config.twilio.whatsappNumber,
				to: reminder.userPhone.startsWith('whatsapp:') ? reminder.userPhone : `whatsapp:${reminder.userPhone}`,
				body: text
			});
		}
		reminder.sent = true;
		await reminder.save();
	} catch (err) {
		// eslint-disable-next-line no-console
		console.error('Failed to send reminder', err.message);
	}
}


