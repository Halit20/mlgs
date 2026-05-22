import { Request, Response } from 'express';

export const listingsController = {
  async getAllListings(req: Request, res: Response): Promise<void> {
    res.status(200).json({
      success: true,
      listings: [
        {
          id: 'list-1',
          title: 'Instagram Travel & Adventure Theme Page (125k Followers)',
          platform: 'INSTAGRAM',
          category: 'Travel & Tourism',
          price: 2450.0,
          isPremium: true,
          isFeatured: true,
          isVerified: true,
          isReviewed: true,
          status: 'ACTIVE'
        }
      ]
    });
  },

  async createListing(req: Request, res: Response): Promise<void> {
    const { title, platform, category, price } = req.body;
    res.status(201).json({
      success: true,
      message: 'Listing created successfully. Awaiting ownership check.',
      listing: {
        id: 'list-created-uuid',
        title,
        platform,
        category,
        price,
        status: 'UNDER_REVIEW'
      }
    });
  },

  async getListingDetails(req: Request, res: Response): Promise<void> {
    res.status(200).json({
      success: true,
      listing: {
        id: req.params.id,
        title: 'Instagram Travel Theme Page',
        platform: 'INSTAGRAM',
        category: 'Travel',
        price: 2450.0,
        followers: 125400,
        engagement: 4.8,
        status: 'ACTIVE'
      }
    });
  }
};
