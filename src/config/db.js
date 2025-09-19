import mongoose from 'mongoose';
import { config } from './env.js';

export async function connectToDatabase(retries = 5) {
	try {
		mongoose.set('strictQuery', true);
		await mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 5000 });
		// eslint-disable-next-line no-console
		console.log('MongoDB connected');
	} catch (error) {
		// eslint-disable-next-line no-console
		console.error('MongoDB connection error:', error.message);
		if (retries > 0) {
			// eslint-disable-next-line no-console
			console.log('Retrying MongoDB connection...');
			await new Promise(r => setTimeout(r, 2000));
			return connectToDatabase(retries - 1);
		}
		process.exit(1);
	}
}


