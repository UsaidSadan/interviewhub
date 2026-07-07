import { Router } from "express";
import { authController } from "../controllers/auth.controller";
import { asyncWrapper } from "../middleware/asyncWrapper";
import { validate } from "../middleware/validate";
import { authenticate } from "../middleware/auth.middleware";
import {
  signupSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  verifyEmailSchema,
} from "../validators/auth.validator";

const router = Router();

/**
 * Auth routes — /api/v1/auth
 *
 * Public routes:
 *   POST /signup
 *   POST /login
 *   POST /refresh
 *   POST /verify-email
 *   POST /forgot-password
 *   POST /reset-password
 *
 * Protected routes:
 *   GET  /me
 */

// Public
router.post(
  "/signup",
  validate(signupSchema),
  asyncWrapper(authController.signup.bind(authController))
);

router.post(
  "/login",
  validate(loginSchema),
  asyncWrapper(authController.login.bind(authController))
);

router.post(
  "/refresh",
  asyncWrapper(authController.refresh.bind(authController))
);

router.post(
  "/verify-email",
  validate(verifyEmailSchema),
  asyncWrapper(authController.verifyEmail.bind(authController))
);

router.post(
  "/forgot-password",
  validate(forgotPasswordSchema),
  asyncWrapper(authController.forgotPassword.bind(authController))
);

router.post(
  "/reset-password",
  validate(resetPasswordSchema),
  asyncWrapper(authController.resetPassword.bind(authController))
);

router.post(
  "/logout",
  asyncWrapper(authController.logout.bind(authController))
);

// Protected

router.get(
  "/me",
  authenticate,
  asyncWrapper(authController.getMe.bind(authController))
);

export default router;
