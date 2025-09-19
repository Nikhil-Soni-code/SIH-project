import Fuse from 'fuse.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function loadJson(relPath) {
	try {
		const p = path.join(__dirname, '..', '..', 'data', relPath);
		const raw = fs.readFileSync(p, 'utf-8');
		return JSON.parse(raw || '{}');
	} catch (e) {
		// eslint-disable-next-line no-console
		console.error(`Failed to load JSON: ${relPath}`, e.message);
		return {};
	}
}

const diseases = loadJson('diseases.json');
const aliases = loadJson('disease_aliases.json');

const diseaseKeys = Object.keys(diseases);
const aliasPairs = Object.entries(aliases).flatMap(([key, list]) => list.map(name => ({ key, name })));
const fuse = new Fuse(aliasPairs, { keys: ['name'], threshold: 0.4 });

export function findDisease(text) {
	const t = (text || '').toLowerCase();
	const official = diseaseKeys.find(d => t.includes(d.toLowerCase()));
	if (official) return official;
	const hit = fuse.search(t)[0];
	return hit?.item?.key || null;
}

export function getDiseaseInfo(key) {
	return diseases[key] || null;
}


