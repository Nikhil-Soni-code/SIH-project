import express from 'express';
import { receiveMessage } from '../controllers/webhookController.js';
import { asyncHandler } from '../utils/errors.js';
import { verifyTwilioSignature } from '../middlewares/twilioAuth.js';

const router = express.Router();

router.post(
	'/twilio',
	express.urlencoded({ extended: false }),
	verifyTwilioSignature,
	asyncHandler(receiveMessage)
);

export default router;


