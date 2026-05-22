import { Router } from 'express';
import { inquiriesController } from './inquiries.controller';

const router = Router();

router.post('/', inquiriesController.submitInquiry);
router.get('/listing/:listingId', inquiriesController.getInquiriesForListing);

export default router;
