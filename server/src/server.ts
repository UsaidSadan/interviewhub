import app from "./app";
import { env } from "./config/env";
import { connectDatabase } from "./config/db";
import { configureCloudinary } from "./config/cloudinary";
import { logger } from "./utils/logger";

/**
 * Server entry point.
 * Connects to MongoDB, configures external services, then starts Express.
 */
const startServer = async (): Promise<void> => {
  try {
    // Connect to MongoDB
    await connectDatabase();

    // Configure Cloudinary
    configureCloudinary();

    // Start Express
    const server = app.listen(env.PORT, () => {
      logger.info(`🚀 InterviewHub API running on port ${env.PORT}`, {
        environment: env.NODE_ENV,
        port: env.PORT,
      });
    });

    // Graceful shutdown
    const gracefulShutdown = (signal: string) => {
      logger.info(`${signal} received. Starting graceful shutdown...`);

      server.close(() => {
        logger.info("HTTP server closed.");
        process.exit(0);
      });

      // Force shutdown after 10 seconds
      setTimeout(() => {
        logger.error("Forced shutdown after timeout.");
        process.exit(1);
      }, 10000);
    };

    process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
    process.on("SIGINT", () => gracefulShutdown("SIGINT"));

    // Handle unhandled rejections
    process.on("unhandledRejection", (reason: unknown) => {
      logger.error("Unhandled Rejection", reason);
    });

    // Handle uncaught exceptions
    process.on("uncaughtException", (error: Error) => {
      logger.error("Uncaught Exception", error);
      process.exit(1);
    });
  } catch (error) {
    logger.error("Failed to start server", error);
    process.exit(1);
  }
};

startServer();
