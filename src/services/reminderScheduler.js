import schedule from 'node-schedule';
import { Reminder } from '../models/Reminder.js';
import { sendWhatsApp } from './twilioSender.js';

export const reminderScheduler = {
	async schedule(userPhone, { scheduleAt, description }) {
		const reminder = await Reminder.create({ userPhone, type: 'medicine', description, scheduleAt });
		return `Reminder set for ${scheduleAt.toLocaleString()}: ${description}`;
	},

	start() {
		schedule.scheduleJob('*/1 * * * *', async () => {
			try {
				const now = new Date();
				const due = await Reminder.find({ sent: false, scheduleAt: { $lte: now } }).limit(50);
				for (const r of due) {
					await sendWhatsApp(r.userPhone, `Reminder: ${r.description}`);
					r.sent = true;
					await r.save();
				}
			} catch (e) {
				// eslint-disable-next-line no-console
				console.error('Reminder scheduler error:', e.message);
			}
		});
	}
};


