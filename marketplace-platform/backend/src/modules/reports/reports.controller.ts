import { Request, Response } from 'express';

export const reportsController = {
  async submitReport(req: Request, res: Response): Promise<void> {
    const { listingId, reason, comments } = req.body;
    res.status(201).json({
      success: true,
      message: 'Abuse report cataloged. Team will review metrics within 24h.',
      report: {
        id: 'rep-new-uuid',
        listingId,
        reason,
        status: 'OPEN'
      }
    });
  }
};
