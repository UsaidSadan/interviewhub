/**
 * Shared TypeScript types mirroring backend models.
 * Keep in sync with server-side interfaces.
 */

// ==================
// User & Auth
// ==================
export interface User {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  isVerified: boolean;
  avatar?: string;

  // Profile fields
  college?: string;
  cgpa?: number;
  skills?: string[];
  github?: string;
  linkedin?: string;
  portfolio?: string;
  bio?: string;
  targetCompanies?: string[];

  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
  };
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

// ==================
// API Response
// ==================
export interface ApiSuccessResponse<T = unknown> {
  success: true;
  statusCode: number;
  message: string;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  statusCode: number;
  message: string;
  errors?: Array<{ field: string; message: string }>;
}

// ==================
// Dashboard
// ==================
export interface DashboardStats {
  totalQuestions: number;
  solvedQuestions: number;
  remainingQuestions: number;
  completionPercentage: number;
  difficultyDistribution: {
    Easy: number;
    Medium: number;
    Hard: number;
  };
  topicDistribution: Array<{ topic: string; count: number }>;
  heatmapData: Array<{ date: string; count: number }>;
}

// ==================
// Company
// ==================
export interface Company {
  _id: string;
  name: string;
  slug: string;
  logo?: string;
  description: string;
  tags: string[];
  totalQuestions: number;
  createdAt: string;
  updatedAt: string;
}

// ==================
// Question
// ==================
export interface Question {
  _id: string;
  title: string;
  slug: string;
  company: Company | string; // populated or just ID
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
  description: string;
  hints?: string[];
  solution?: string;
  externalLink?: string;
  tags: string[];
  estimatedTime?: number;
  createdAt: string;
  updatedAt: string;
}

// ==================
// Progress
// ==================
export interface Progress {
  _id: string;
  user: string;
  question: Question | string; // populated or just ID
  solved: boolean;
  bookmarked: boolean;
  personalNotes?: string;
  solvedAt?: string;
  createdAt: string;
  updatedAt: string;
}

// ==================
// Notes
// ==================
export interface Note {
  _id: string;
  user: string;
  title: string;
  content: string;
  tags: string[];
  pinned: boolean;
  relatedQuestion?: Question;
  relatedCompany?: Company;
  createdAt: string;
  updatedAt: string;
}

// ==================
// Resume
// ==================
export interface Resume {
  _id: string;
  user: string;
  originalName: string;
  fileUrl: string;
  publicId: string;
  version: number;
  uploadedAt: string;
}

// ==================
// Interview
// ==================
export interface Interview {
  _id: string;
  user: string;
  company?: string;
  type: "DSA" | "System Design" | "Behavioral" | "Frontend" | "Backend" | "Fullstack";
  date: string;
  status: "scheduled" | "completed" | "cancelled";
  rating?: number;
  feedback?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// ==================
// Pagination
// ==================
export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// ==================
// AI Assistant
// ==================
export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}
