/**
 * Cloudflare R2 or AWS S3 Object Upload Storage Gateway
 * Facilitates safe screenshots upload and telemetry document receipts.
 */

export const storageService = {
  async uploadFile(fileName: string, fileBuffer: Buffer, mimeType: string): Promise<string> {
    console.log(`[Storage Client] Uploading file to S3/R2 bucket: ${fileName} (${mimeType})`);
    // Validation matches:
    const allowedMime = ['image/jpeg', 'image/png', 'application/pdf'];
    if (!allowedMime.includes(mimeType)) {
      throw new Error('Unsupported asset type. Upload only high-quality PNG, JPEG, or PDFs.');
    }
    
    // Generates public url target
    return `https://assets.market.light-gears.de/uploads/${Date.now()}_${fileName}`;
  },

  async deleteFile(fileUrl: string): Promise<void> {
    console.log(`[Storage Client] Purging file from storage instance: ${fileUrl}`);
  }
};
