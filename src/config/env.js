import dotenv from 'dotenv';

dotenv.config();

export const config = {
	port: process.env.PORT ? Number(process.env.PORT) : 5000,
	mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/swasthya_sathi',
	twilio: {
		accountSid: process.env.TWILIO_ACCOUNT_SID || '',
		authToken: process.env.TWILIO_AUTH_TOKEN || '',
		whatsappNumber: process.env.TWILIO_WHATSAPP_NUMBER || 'whatsapp:+14155238886'
	}
};


