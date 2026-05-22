import { Router } from 'express';
import { listingsController } from './listings.controller';

const router = Router();

router.get('/', listingsController.getAllListings);
router.post('/', listingsController.createListing);
router.get('/:id', listingsController.getListingDetails);

export default router;
