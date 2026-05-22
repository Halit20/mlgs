import { Request, Response } from 'express';

export const usersController = {
  async getProfile(req: Request, res: Response): Promise<void> {
    res.status(200).json({
      success: true,
      user: {
        id: req.params.id || 'u-1',
        username: 'alex_creator',
        email: 'alex@example.com',
        role: 'SELLER',
        isPremium: true,
        createdAt: '2026-01-15T08:00:00Z'
      }
    });
  },

  async updateProfile(req: Request, res: Response): Promise<void> {
    res.status(200).json({
      success: true,
      message: 'Profile update mock successful.'
    });
  }
};
