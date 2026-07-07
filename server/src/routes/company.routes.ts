import { Router } from "express";
import { companyController } from "../controllers/company.controller";
import { asyncWrapper } from "../middleware/asyncWrapper";
import { validate } from "../middleware/validate";
import { authenticate } from "../middleware/auth.middleware";
import {
  createCompanySchema,
  updateCompanySchema,
} from "../validators/company.validator";

const router = Router();

// Public routes
router.get("/", asyncWrapper(companyController.list.bind(companyController)));
router.get("/:slug", asyncWrapper(companyController.get.bind(companyController)));

// Protected routes (RBAC can be added here later)
router.post(
  "/",
  authenticate,
  validate(createCompanySchema),
  asyncWrapper(companyController.create.bind(companyController))
);

router.patch(
  "/:id",
  authenticate,
  validate(updateCompanySchema),
  asyncWrapper(companyController.update.bind(companyController))
);

router.delete(
  "/:id",
  authenticate,
  asyncWrapper(companyController.delete.bind(companyController))
);

export default router;
