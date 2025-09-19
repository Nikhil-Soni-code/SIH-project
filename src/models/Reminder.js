import mongoose from 'mongoose';

const reminderSchema = new mongoose.Schema(
	{
		userPhone: { type: String, required: true, index: true },
		type: { type: String, enum: ['medicine', 'vaccination'], required: true },
		description: { type: String, required: true },
		scheduleAt: { type: Date, required: true },
		sent: { type: Boolean, default: false }
	},
	{ timestamps: true }
);

export const Reminder = mongoose.model('Reminder', reminderSchema);


