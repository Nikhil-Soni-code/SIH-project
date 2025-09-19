import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { detectIntent } from './nlp/intents.js';
import { findDisease, getDiseaseInfo } from './nlp/diseaseFinder.js';
import { t } from '../utils/i18n.js';
import { MessageLog } from '../models/MessageLog.js';
import { reminderParser } from './reminderParser.js';
import { reminderScheduler } from './reminderScheduler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function loadVaccinations() {
	try {
		const p = path.join(__dirname, '..', 'data', 'vaccinations.json');
		const raw = fs.readFileSync(p, 'utf-8');
		return JSON.parse(raw || '{}');
	} catch (e) {
		// eslint-disable-next-line no-console
		console.error('Failed to load vaccinations.json', e.message);
		return {};
	}
}

function detectLanguage(text) {
	if (/\b(hi|hindi|हिंदी)\b/i.test(text)) return 'hi';
	if (/(odia|oriya|ଓଡ଼ିଆ|or)/i.test(text)) return 'or';
	return 'en';
}

async function composeResponse(text, context) {
	const lang = detectLanguage(text);
	const intent = detectIntent(text);

	if (intent === 'greet') return t('greet', { lng: lang });

	if (intent === 'ask_vaccination') {
		const vaccinations = loadVaccinations();
		const sched = vaccinations.adult;
		return sched?.[lang] || sched?.en || t('not_found', { lng: lang });
	}

	if (intent === 'set_reminder') {
		const parsed = reminderParser.parse(text);
		const confirmation = await reminderScheduler.schedule(context.from, parsed);
		return confirmation;
	}

	if (intent === 'contact_asha') {
		return t('contact_asha', { lng: lang });
	}

	const disease = findDisease(text) || 'malaria';
	const info = getDiseaseInfo(disease);
	if (!info) return t('fallback', { lng: lang });

	if (intent === 'ask_symptoms') {
		return `${disease.toUpperCase()} - SYMPTOMS\n${info.symptoms?.[lang] || info.symptoms?.en || t('not_found', { lng: lang })}`;
	}
	if (intent === 'ask_prevention') {
		return `${disease.toUpperCase()} - PREVENTION\n${info.prevention?.[lang] || info.prevention?.en || t('not_found', { lng: lang })}`;
	}

	const sym = info.symptoms?.[lang] || info.symptoms?.en || '-';
	const prev = info.prevention?.[lang] || info.prevention?.en || '-';
	return `${disease.toUpperCase()}\nSymptoms: ${sym}\nPrevention: ${prev}`;
}

export const chatbotService = {
	async getReply({ from, text, channel }) {
		let reply = '';
		try {
			reply = await composeResponse(text, { from, channel });
		} catch (e) {
			// eslint-disable-next-line no-console
			console.error('composeResponse error:', e.message);
			reply = 'Sorry, something went wrong.';
		}
		try {
			await MessageLog.create({ from, channel, language: detectLanguage(text), userMessage: text, botResponse: reply });
		} catch (e) {
			// eslint-disable-next-line no-console
			console.error('MessageLog insert error:', e.message);
		}
		return reply;
	}
};


