/**
 * Structured Operational Logging Utility
 */

export const logger = {
  info(message: string, context?: any) {
    const timestamp = new Date().toISOString();
    console.log(`[INFO] [${timestamp}] ${message}`, context ? JSON.stringify(context) : '');
  },

  warn(message: string, context?: any) {
    const timestamp = new Date().toISOString();
    console.warn(`[WARN] [${timestamp}] ⚠️ ${message}`, context ? JSON.stringify(context) : '');
  },

  error(message: string, err?: any) {
    const timestamp = new Date().toISOString();
    console.error(`[ERROR] [${timestamp}] 🛑 ${message}`, err || '');
  }
};
