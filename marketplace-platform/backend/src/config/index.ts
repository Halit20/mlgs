/**
 * Backend Configuration Setup for LGS Internal Marketplace SaaS
 * Domain constraints: api-market.light-gears.de
 */

export const BACKEND_CONFIG = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',

  // Database Connection Configuration (Prisma PostgreSQL)
  database: {
    url: process.env.DATABASE_URL || 'postgresql://postgres:postgres_secret@localhost:5432/lgs_market?schema=public'
  },

  // Encryption & Authorization
  auth: {
    jwtSecret: process.env.JWT_SECRET || 'lgs_develop_jwt_secret_token_placeholder',
    jwtExpiration: '7d',
    cookieSecure: process.env.NODE_ENV === 'production',
    cookieSameSite: 'lax' as const
  },

  // Stripe Billing Integration
  stripe: {
    secretKey: process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder',
    webhookSecret: process.env.STRIPE_WEBHOOK_SECRET || 'whsec_placeholder',
    pricing: {
      featuredBoost: 'price_boost_19',
      premiumListing: 'price_premium_49',
      sellerMonthly: 'price_seller_99'
    }
  },

  // Storage Bucket Cloudflare R2 or AWS S3
  storage: {
    bucketName: process.env.STORAGE_BUCKET_NAME || 'lgs-market-assets',
    endpoint: process.env.STORAGE_ENDPOINT || 'https://cloudflare-r2-endpoint-placeholder.com',
    accessKeyId: process.env.STORAGE_ACCESS_KEY_ID || 'r2_access_key',
    secretAccessKey: process.env.STORAGE_SECRET_ACCESS_KEY || 'r2_secret_key'
  }
};
