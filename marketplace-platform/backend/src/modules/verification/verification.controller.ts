import { Request, Response } from 'express';

export const verificationController = {
  async submitVerificationProof(req: Request, res: Response): Promise<void> {
    const { listingId, token, screenCaptureUrl } = req.body;
    res.status(201).json({
      success: true,
      message: 'Verification proof captured. Awaiting admin review.',
      verification: {
        id: 'ver-uuid-1',
        listingId,
        status: 'PENDING_APPROVAL'
      }
    });
  },

  async confirmChannelVerify(req: Request, res: Response): Promise<void> {
    const { listingId } = req.params;
    res.status(200).json({
      success: true,
      message: 'Verification status approved. Badges updated.',
      listingId,
      badge: 'VERIFIED_OWNERSHIP'
    });
  }
};
