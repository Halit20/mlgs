/**
 * LGS Marketplace Backend API Gateway Placeholder
 * Target Backend Base URL (later): api-market.light-gears.de
 */

const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://api-market.light-gears.de' 
  : '/api';

export const apiService = {
  // Health Check
  async checkHealth() {
    const res = await fetch(`${API_BASE_URL}/health`);
    return res.json();
  },

  // Listings API Endpoints
  listings: {
    async fetchAll(platform?: string) {
      console.log(`[API Service] fetching listings for ${platform || 'All'}`);
      // In next phase, change to fetch(`${API_BASE_URL}/listings`)
      return [];
    },
    async create(data: any) {
      console.log('[API Service] creating listing', data);
      return { success: true, id: 'list-new' };
    },
    async requestFeatured(id: string) {
      console.log('[API Service] requesting featured boost', id);
      return { success: true };
    }
  },

  // Direct Deals API Endpoints
  deals: {
    async propose(terms: any) {
      console.log('[API Service] proposing direct private deal terms', terms);
      return { success: true, dealId: 'dd-new' };
    }
  },

  // Inquiries / Chats API
  messages: {
    async send(message: any) {
      console.log('[API Service] sending message', message);
      return { success: true };
    }
  }
};
