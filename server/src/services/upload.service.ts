import { v2 as cloudinary } from "cloudinary";
import streamifier from "streamifier";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadService = {
  /**
   * Uploads a file buffer to Cloudinary
   */
  async uploadFile(buffer: Buffer, folder: string, originalName: string): Promise<{ url: string; publicId: string }> {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: "raw", // PDFs/DOCX should be raw or auto
          public_id: `${Date.now()}-${originalName.replace(/[^a-zA-Z0-9.-]/g, "_")}`,
        },
        (error, result) => {
          if (error || !result) return reject(error || new Error("Upload failed"));
          resolve({ url: result.secure_url, publicId: result.public_id });
        }
      );

      streamifier.createReadStream(buffer).pipe(uploadStream);
    });
  },

  /**
   * Deletes a file from Cloudinary by its publicId
   */
  async deleteFile(publicId: string): Promise<void> {
    await cloudinary.uploader.destroy(publicId, { resource_type: "raw" });
  },
};
