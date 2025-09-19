import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function loadJson(file) {
	const filepath = path.join(__dirname, '..', 'data', file);
	const raw = fs.readFileSync(filepath, 'utf-8');
	return JSON.parse(raw || '{}');
}

const diseases = () => loadJson('diseases.json');
const vaccinations = () => loadJson('vaccinations.json');

export function detectIntent(messageText) {
	const text = (messageText || '').toLowerCase();
	if (/(symptom|symptoms|लक्षण|ଲକ୍ଷଣ)/.test(text)) return 'ask_symptoms';
	if (/(prevent|prevention|बचाव|ପ୍ରତିରୋଧ)/.test(text)) return 'ask_prevention';
	if (/(vaccine|vaccination|टीका|ଟୀକା)/.test(text)) return 'ask_vaccination';
	if (/(remind|reminder|याद|ସ୍ମରଣ)/.test(text)) return 'set_reminder';
	if (/(hello|hi|namaste|namaskar|ନମସ୍କାର)/.test(text)) return 'greet';
	if (/(help|emergency|asha|आशा|ଆଶା)/.test(text)) return 'contact_asha';
	return 'fallback';
}

export function extractEntityDisease(messageText) {
	const allDiseases = Object.keys(diseases());
	const text = (messageText || '').toLowerCase();
	return allDiseases.find(d => text.includes(d.toLowerCase())) || null;
}

export function getDiseaseInfo(diseaseKey) {
	const data = diseases();
	return data[diseaseKey] || null;
}

export function getVaccinationSchedule(ageOrName) {
	const data = vaccinations();
	return data[ageOrName] || null;
}

// ---- Enhanced helpers for broader coverage ----
const diseaseAliases = {
	malaria: ['malaria', 'plasmodium', 'mosquito fever'],
	tb: ['tb', 'tuberculosis', 'koch']
};

export function findDiseaseByAliases(messageText) {
	const text = (messageText || '').toLowerCase();
	for (const [key, aliases] of Object.entries(diseaseAliases)) {
		if (aliases.some(a => text.includes(a))) return key;
	}
	// fallback to contained official names
	const official = Object.keys(diseases());
	return official.find(d => text.includes(d.toLowerCase())) || null;
}

export function detectQuestionType(messageText) {
	const text = (messageText || '').toLowerCase();
	if (/(what|which|tell).*(symptom|sign)/.test(text)) return 'symptoms';
	if (/(how|ways).*(prevent|avoid|protect)/.test(text)) return 'prevention';
	if (/(vaccine|vaccination|immuni)/.test(text)) return 'vaccination';
	return 'general';
}

export function composeResponse(messageText, lang = 'en') {
	const type = detectQuestionType(messageText);
	const diseaseKey = findDiseaseByAliases(messageText) || 'malaria';
	if (type === 'vaccination') {
		const schedule = getVaccinationSchedule('adult');
		return schedule?.[lang] || schedule?.en || 'Vaccination information unavailable.';
	}
	const info = getDiseaseInfo(diseaseKey);
	if (info) {
		if (type === 'symptoms') {
			return `${diseaseKey.toUpperCase()} - SYMPTOMS\n${info.symptoms?.[lang] || info.symptoms?.en || ''}`.trim();
		}
		if (type === 'prevention') {
			return `${diseaseKey.toUpperCase()} - PREVENTION\n${info.prevention?.[lang] || info.prevention?.en || ''}`.trim();
		}
		// General: provide brief both
		const sym = info.symptoms?.[lang] || info.symptoms?.en || '';
		const prev = info.prevention?.[lang] || info.prevention?.en || '';
		return `${diseaseKey.toUpperCase()}\nSymptoms: ${sym}\nPrevention: ${prev}`.trim();
	}
	return 'I will try to help. Please ask about symptoms, prevention, or vaccinations.';
}


