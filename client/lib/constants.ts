/**
 * Application-wide constants.
 */
export const APP_NAME = "InterviewHub";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";

export const ROUTES = {
  // Auth
  LOGIN: "/login",
  SIGNUP: "/signup",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/reset-password",
  VERIFY_EMAIL: "/verify-email",

  // App
  DASHBOARD: "/dashboard",
  COMPANIES: "/companies",
  NOTES: "/notes",
  RESUMES: "/resumes",
  PROFILE: "/profile",
  INTERVIEWS: "/interviews",
  ASSISTANT: "/assistant",
} as const;

export const QUERY_KEYS = {
  USER: ["user"] as const,
  DASHBOARD: ["dashboard"] as const,
  COMPANIES: ["companies"] as const,
  QUESTIONS: ["questions"] as const,
  NOTES: ["notes"] as const,
  RESUMES: ["resumes"] as const,
  INTERVIEWS: ["interviews"] as const,
} as const;
