import { Router } from 'express';
import { usersController } from './users.controller';

const router = Router();

router.get('/:id', usersController.getProfile);
router.put('/:id', usersController.updateProfile);

export default router;
