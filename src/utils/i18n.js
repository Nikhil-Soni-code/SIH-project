import i18next from 'i18next';
import Backend from 'i18next-fs-backend';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function initializeI18n() {
	try {
		await i18next
			.use(Backend)
			.init({
				lng: 'en',
				fallbackLng: 'en',
				supportedLngs: ['en', 'hi', 'or'],
				backend: {
					loadPath: path.join(__dirname, '..', 'locales', '{{lng}}', 'translation.json')
				}
			});
	} catch (e) {
		// eslint-disable-next-line no-console
		console.error('i18n init error:', e.message);
	}
}

export function t(key, options = {}) {
	return i18next.t(key, options);
}


