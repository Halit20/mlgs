import { Router } from 'express';
import { verificationController } from './verification.controller';

const router = Router();

router.post('/proof', verificationController.submitVerificationProof);
router.patch('/:listingId/approve', verificationController.confirmChannelVerify);

export default router;
