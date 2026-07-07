import { Router } from "express";
import { questionController } from "../controllers/question.controller";
import { asyncWrapper } from "../middleware/asyncWrapper";
import { validate } from "../middleware/validate";
import { authenticate } from "../middleware/auth.middleware";
import {
  createQuestionSchema,
  updateQuestionSchema,
} from "../validators/question.validator";

const router = Router();

// Public routes
router.get("/", asyncWrapper(questionController.list.bind(questionController)));
router.get("/:slug", asyncWrapper(questionController.get.bind(questionController)));

// Protected routes
router.post(
  "/",
  authenticate,
  validate(createQuestionSchema),
  asyncWrapper(questionController.create.bind(questionController))
);

router.patch(
  "/:id",
  authenticate,
  validate(updateQuestionSchema),
  asyncWrapper(questionController.update.bind(questionController))
);

router.delete(
  "/:id",
  authenticate,
  asyncWrapper(questionController.delete.bind(questionController))
);

export default router;
