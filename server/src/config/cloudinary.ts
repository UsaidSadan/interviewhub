import { v2 as cloudinary } from "cloudinary";
import { env } from "./env";

/**
 * Configure Cloudinary SDK.
 * Call this once at startup.
 */
export const configureCloudinary = (): void => {
  cloudinary.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET,
    secure: true,
  });

  console.log("☁️  Cloudinary configured");
};

export { cloudinary };
