export const INTENTS = [
	{ name: 'greet', patterns: [/^(hi|hello|namaste|namaskar|नमस्ते|ନମସ୍କାର)\b/i], score: 1 },
	{ name: 'ask_symptoms', patterns: [/\b(symptom|symptoms|लक्षण|ଲକ୍ଷଣ)\b/i], score: 0.9 },
	{ name: 'ask_prevention', patterns: [/\b(prevent|prevention|बचाव|ପ୍ରତିରୋଧ)\b/i], score: 0.9 },
	{ name: 'ask_vaccination', patterns: [/\b(vaccine|vaccination|टीका|ଟୀକା)\b/i], score: 0.85 },
	{ name: 'set_reminder', patterns: [/\b(remind|reminder|याद|ସ୍ମରଣ)\b/i], score: 0.8 },
	{ name: 'contact_asha', patterns: [/\b(asha|help|emergency|आशा|ଆଶା)\b/i], score: 0.7 }
];

export function detectIntent(text) {
	const lower = (text || '').toLowerCase();
	let best = { name: 'fallback', score: 0 };
	for (const intent of INTENTS) {
		if (intent.patterns.some(r => r.test(lower)) && intent.score > best.score) {
			best = { name: intent.name, score: intent.score };
		}
	}
	return best.name;
}


