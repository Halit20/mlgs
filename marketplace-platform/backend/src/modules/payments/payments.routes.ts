import { Router } from 'express';
import { paymentsController } from './payments.controller';

const router = Router();

router.post('/checkout-session', paymentsController.createCheckoutSession);
router.post('/webhook', paymentsController.handleStripeWebhook);

export default router;
