import mongoose from 'mongoose';

const messageLogSchema = new mongoose.Schema(
	{
		from: { type: String, required: true },
		to: { type: String },
		channel: { type: String, enum: ['sms', 'whatsapp'], required: true },
		language: { type: String, enum: ['en', 'hi', 'or'], default: 'en' },
		userMessage: { type: String },
		botResponse: { type: String },
		intent: { type: String },
		metadata: { type: Object }
	},
	{ timestamps: true }
);

export const MessageLog = mongoose.model('MessageLog', messageLogSchema);


