import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { config } from './config/env.js';
import { connectToDatabase } from './config/db.js';
import webhookRoutes from './routes/webhook.js';
import { initializeI18n } from './utils/i18n.js';
import { startReminderScheduler } from './services/reminderService.js';
import { reminderScheduler } from './services/reminderScheduler.js';
import { startOutbreakAlerts } from './services/alertService.js';
import { notFoundHandler, errorHandler } from './middlewares/errorMiddleware.js';

async function bootstrap() {
	await initializeI18n();
	await connectToDatabase();

	const app = express();
	app.use(cors());
	app.use(bodyParser.json());

	app.get('/', (_req, res) => {
		res.send('Swasthya Sathi backend running');
	});

	app.use('/webhook', webhookRoutes);

	app.get('/health', (_req, res) => res.json({ status: 'ok' }));
	app.get('/ready', (_req, res) => res.json({ db: true }));

	app.use(notFoundHandler);
	app.use(errorHandler);

	app.listen(config.port, () => {
		// eslint-disable-next-line no-console
		console.log(`Server listening on http://localhost:${config.port}`);
	});

	startReminderScheduler();
	startOutbreakAlerts();
	reminderScheduler.start();
}

bootstrap();

process.on('unhandledRejection', (reason) => {
	// eslint-disable-next-line no-console
	console.error('Unhandled Rejection:', reason);
});

process.on('uncaughtException', (err) => {
	// eslint-disable-next-line no-console
	console.error('Uncaught Exception:', err);
});


