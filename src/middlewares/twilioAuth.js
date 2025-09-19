import twilio from 'twilio';
import { config } from '../config/env.js';

// Optional: verify Twilio signature if credentials are set
export function verifyTwilioSignature(req, res, next) {
	// In non-production, bypass signature verification for easier local testing
	if (process.env.NODE_ENV !== 'production') return next();
	const { accountSid, authToken } = config.twilio;
	if (!accountSid || !authToken) return next();
	try {
		const signature = req.headers['x-twilio-signature'];
		const url = `${req.protocol}://${req.get('host')}${req.originalUrl}`;
		const isValid = twilio.validateRequest(authToken, signature, url, req.body || {});
		if (!isValid) return res.status(401).send('Invalid Twilio signature');
		return next();
	} catch (e) {
		return res.status(400).send('Signature verification failed');
	}
}


