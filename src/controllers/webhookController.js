
import { User } from '../models/User.js';
import { MessageLog } from '../models/MessageLog.js';
import { Reminder } from '../models/Reminder.js';
import { chatbotService } from '../services/chatbotService.js';
import { t } from '../utils/i18n.js';
import { AppError } from '../utils/errors.js';
import twilio from 'twilio';

function extractLanguage(text) {
	if (/\b(hi|hindi|हिंदी)\b/i.test(text)) return 'hi';
	if (/(odia|oriya|ଓଡ଼ିଆ|or)/i.test(text)) return 'or';
	return 'en';
}

export async function receiveMessage(req, res) {
	const from = req.body?.From || '';
	const body = (req.body?.Body || '').trim();
	// eslint-disable-next-line no-console
	console.log('Incoming message body:', body);
	const safeText = body || 'hello';
	const reply = await chatbotService.getReply({
		from,
		text: safeText,
		channel: (from || '').startsWith('whatsapp:') ? 'whatsapp' : 'sms'
	});
	const twiml = new twilio.twiml.MessagingResponse();
	twiml.message(reply);
	res.type('text/xml');
	return res.status(200).send(twiml.toString());
}


