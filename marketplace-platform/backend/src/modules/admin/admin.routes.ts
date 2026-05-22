import { Router } from 'express';
import { adminController } from './admin.controller';

const router = Router();

router.get('/logs', adminController.getAuditLogs);
router.patch('/listings/:listingId/status', adminController.toggleLockListing);

export default router;
