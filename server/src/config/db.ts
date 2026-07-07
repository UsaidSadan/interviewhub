import mongoose from "mongoose";
import { env } from "./env";

/**
 * Connect to MongoDB with retry logic.
 * Mongoose handles connection pooling internally.
 */
export const connectDatabase = async (): Promise<void> => {
  const MAX_RETRIES = 3;
  const RETRY_DELAY_MS = 5000;

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      await mongoose.connect(env.MONGO_URI, {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
        family: 4, // Force IPv4, prevents Node 17+ ECONNREFUSED on Windows
      });

      console.log(`✅ MongoDB connected: ${mongoose.connection.host}`);

      mongoose.connection.on("error", (error) => {
        console.error("MongoDB connection error:", error);
      });

      mongoose.connection.on("disconnected", () => {
        console.warn("⚠️  MongoDB disconnected. Attempting to reconnect...");
      });

      return;
    } catch (error) {
      console.error(
        `❌ MongoDB connection attempt ${attempt}/${MAX_RETRIES} failed:`,
        error instanceof Error ? error.message : error
      );

      if (attempt === MAX_RETRIES) {
        console.error("Failed to connect to MongoDB after maximum retries.");
        process.exit(1);
      }

      console.log(`Retrying in ${RETRY_DELAY_MS / 1000}s...`);
      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
    }
  }
};
