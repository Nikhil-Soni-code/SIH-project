import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
	{
		phone: { type: String, required: true, index: true },
		preferredLanguage: { type: String, enum: ['en', 'hi', 'or'], default: 'en' },
		name: { type: String },
		village: { type: String },
		ashaContact: { type: String }
	},
	{ timestamps: true }
);

userSchema.index({ phone: 1 }, { unique: true });

export const User = mongoose.model('User', userSchema);


