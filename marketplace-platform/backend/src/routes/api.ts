import { Router, Request, Response } from 'express';
import authRouter from '../modules/auth/auth.routes';
import usersRouter from '../modules/users/users.routes';
import listingsRouter from '../modules/listings/listings.routes';
import inquiriesRouter from '../modules/inquiries/inquiries.routes';
import messagesRouter from '../modules/messages/messages.routes';
import paymentsRouter from '../modules/payments/payments.routes';
import reportsRouter from '../modules/reports/reports.routes';
import adminRouter from '../modules/admin/admin.routes';
import verificationRouter from '../modules/verification/verification.routes';

const apiRouter = Router();

// Basic API Health Checks
apiRouter.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    api: 'LGS Internal Marketplace SaaS API'
  });
});

// Mount modules pathing
apiRouter.use('/auth', authRouter);
apiRouter.use('/users', usersRouter);
apiRouter.use('/listings', listingsRouter);
apiRouter.use('/inquiries', inquiriesRouter);
apiRouter.use('/messages', messagesRouter);
apiRouter.use('/payments', paymentsRouter);
apiRouter.use('/reports', reportsRouter);
apiRouter.use('/admin', adminRouter);
apiRouter.use('/verification', verificationRouter);

export default apiRouter;
