import { Router } from 'express';
import { reportsController } from './reports.controller';

const router = Router();

router.post('/', reportsController.submitReport);

export default router;
