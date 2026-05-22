import { Request, Response } from 'express';

export const inquiriesController = {
  async submitInquiry(req: Request, res: Response): Promise<void> {
    const { listingId, message } = req.body;
    res.status(201).json({
      success: true,
      message: 'Inquiry submitted successful. Direct contact initiated.',
      inquiry: {
        id: 'inq-new-uuid',
        listingId,
        buyerId: 'u-2',
        message,
        status: 'PENDING'
      }
    });
  },

  async getInquiriesForListing(req: Request, res: Response): Promise<void> {
    res.status(200).json({
      success: true,
      inquiries: [
        {
          id: 'inq-1',
          listingId: req.params.listingId,
          buyerName: 'digital_investor',
          message: 'Interested in travel page.',
          status: 'PENDING'
        }
      ]
    });
  }
};
