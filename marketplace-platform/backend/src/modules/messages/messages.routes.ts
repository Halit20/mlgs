import { Router } from 'express';
import { messagesController } from './messages.controller';

const router = Router();

router.post('/', messagesController.sendMessage);
router.get('/:counterpartyId', messagesController.getChatHistory);

export default router;
