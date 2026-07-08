import { Router } from "express";
import { authenticate, authorize } from "../middleware/auth.middleware";
import { asyncWrapper } from "../middleware/asyncWrapper";

import { adminAnalyticsController } from "../controllers/admin.analytics.controller";
import { adminUserController } from "../controllers/admin.user.controller";
import { adminCompanyController } from "../controllers/admin.company.controller";
import { adminQuestionController } from "../controllers/admin.question.controller";

const router = Router();

// Protect all admin routes
router.use(authenticate);
router.use(authorize("admin"));

// Analytics
router.get(
  "/analytics/dashboard",
  asyncWrapper(adminAnalyticsController.getDashboardStats.bind(adminAnalyticsController))
);

// Users
router.get(
  "/users",
  asyncWrapper(adminUserController.listUsers.bind(adminUserController))
);
router.patch(
  "/users/:id/role",
  asyncWrapper(adminUserController.updateUserRole.bind(adminUserController))
);

// Companies
router.get(
  "/companies",
  asyncWrapper(adminCompanyController.listCompanies.bind(adminCompanyController))
);
router.post(
  "/companies",
  asyncWrapper(adminCompanyController.createCompany.bind(adminCompanyController))
);
router.patch(
  "/companies/:id",
  asyncWrapper(adminCompanyController.updateCompany.bind(adminCompanyController))
);
router.delete(
  "/companies/:id",
  asyncWrapper(adminCompanyController.deleteCompany.bind(adminCompanyController))
);

// Questions
router.get(
  "/questions",
  asyncWrapper(adminQuestionController.listQuestions.bind(adminQuestionController))
);
router.post(
  "/questions",
  asyncWrapper(adminQuestionController.createQuestion.bind(adminQuestionController))
);
router.patch(
  "/questions/:id",
  asyncWrapper(adminQuestionController.updateQuestion.bind(adminQuestionController))
);
router.delete(
  "/questions/:id",
  asyncWrapper(adminQuestionController.deleteQuestion.bind(adminQuestionController))
);

export default router;
