import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import swaggerUi from "swagger-ui-express";
import YAML from "yamljs";
import path from "path";
import { env } from "./config/env";
import { errorHandler } from "./middleware/errorHandler";
import { HttpStatus } from "./constants/httpStatus";
import { ApiResponse } from "./utils/ApiResponse";
import authRoutes from "./routes/auth.routes";
import companyRoutes from "./routes/company.routes";
import questionRoutes from "./routes/question.routes";
import progressRoutes from "./routes/progress.routes";
import dashboardRoutes from "./routes/dashboard.routes";
import noteRoutes from "./routes/note.routes";
import resumeRoutes from "./routes/resume.routes";
import userRoutes from "./routes/user.routes";
import interviewRoutes from "./routes/interview.routes";
import aiRoutes from "./routes/ai.routes";
import adminRoutes from "./routes/admin.routes";

/**
 * Create and configure the Express application.
 * Separated from server.ts so we can test the app without starting the server.
 */
const app = express();

// ---------------------
// Security Middleware
// ---------------------
app.use(helmet());
app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true, // Required for HTTP-only cookies
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Basic rate limiting setup
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // limit each IP to 1000 requests per windowMs
  message: "Too many requests from this IP, please try again after 15 minutes",
  standardHeaders: true,
  legacyHeaders: false,
});
app.use("/api", limiter);

// ---------------------
// Parsing Middleware
// ---------------------
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());

import { logger } from "./utils/logger";

// ---------------------
// Logging
// ---------------------
const morganFormat = env.NODE_ENV === "development" ? "dev" : "combined";
app.use(
  morgan(morganFormat, {
    stream: {
      write: (message) => logger.info(message.trim()),
    },
  })
);

// ---------------------
// Health Check
// ---------------------
app.get("/api/v1/health", (_req, res) => {
  res.status(HttpStatus.OK).json(
    new ApiResponse(HttpStatus.OK, "InterviewHub API is running", {
      status: "healthy",
      timestamp: new Date().toISOString(),
      environment: env.NODE_ENV,
    })
  );
});

// ---------------------
// API Routes
// ---------------------
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/companies", companyRoutes);
app.use("/api/v1/questions", questionRoutes);
app.use("/api/v1", progressRoutes); // Mounts /me and /questions/:id actions
app.use("/api/v1/dashboard", dashboardRoutes);
app.use("/api/v1/notes", noteRoutes);
app.use("/api/v1/resumes", resumeRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/interviews", interviewRoutes);
app.use("/api/v1/ai", aiRoutes);
app.use("/api/v1/admin", adminRoutes);

// ---------------------
// Swagger UI Documentation
// ---------------------
const swaggerDocument = YAML.load(path.join(__dirname, "../../docs/openapi.yaml"));
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// ---------------------
// 404 Handler
// ---------------------
app.use((_req, res) => {
  res.status(HttpStatus.NOT_FOUND).json({
    success: false,
    statusCode: HttpStatus.NOT_FOUND,
    message: `Route not found`,
  });
});

// ---------------------
// Global Error Handler (must be last)
// ---------------------
app.use(errorHandler);

export default app;
