/**
 * Reusable response messages.
 * Keeps strings consistent and makes i18n easier later.
 */
export const Messages = {
  // Auth
  SIGNUP_SUCCESS: "Account created successfully. Please verify your email.",
  LOGIN_SUCCESS: "Logged in successfully.",
  LOGOUT_SUCCESS: "Logged out successfully.",
  EMAIL_VERIFIED: "Email verified successfully.",
  PASSWORD_RESET_EMAIL_SENT: "Password reset link sent to your email.",
  PASSWORD_RESET_SUCCESS: "Password reset successfully.",
  TOKEN_REFRESHED: "Token refreshed successfully.",

  // Auth Errors
  INVALID_CREDENTIALS: "Invalid email or password.",
  EMAIL_ALREADY_EXISTS: "An account with this email already exists.",
  EMAIL_NOT_VERIFIED: "Please verify your email before logging in.",
  INVALID_TOKEN: "Invalid or expired token.",
  UNAUTHORIZED: "You are not authorized to access this resource.",
  FORBIDDEN: "You do not have permission to perform this action.",

  // General
  NOT_FOUND: "Resource not found.",
  INTERNAL_ERROR: "An unexpected error occurred. Please try again later.",
  VALIDATION_ERROR: "Validation failed.",
  FETCH_SUCCESS: "Data fetched successfully.",
  CREATE_SUCCESS: "Created successfully.",
  UPDATE_SUCCESS: "Updated successfully.",
  DELETE_SUCCESS: "Deleted successfully.",

  // File Upload
  FILE_UPLOAD_SUCCESS: "File uploaded successfully.",
  FILE_TOO_LARGE: "File size exceeds the maximum limit.",
  INVALID_FILE_TYPE: "Invalid file type.",
} as const;
