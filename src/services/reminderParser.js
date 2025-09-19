import * as chrono from 'chrono-node';

export const reminderParser = {
	parse(text) {
		const when = chrono.parseDate(text, new Date(), { forwardDate: true });
		const scheduleAt = when || new Date(Date.now() + 60 * 60 * 1000);
		const m = /remind(?:\s+me)?(?:\s+to)?(?:\s+about)?\s+(.+?)(?:\s+at|\s+in|\s+on|\s+tomorrow|\s+next|$)/i.exec(text);
		const description = (m && m[1]) ? m[1].trim() : 'Health reminder';
		return { scheduleAt, description };
	}
};


