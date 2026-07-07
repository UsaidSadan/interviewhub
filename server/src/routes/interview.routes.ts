import { Router } from "express";
import { interviewController } from "../controllers/interview.controller";
import { authenticate } from "../middleware/auth.middleware";
import { asyncWrapper } from "../middleware/asyncWrapper";

const router = Router();

router.use(authenticate);

router.post("/", asyncWrapper(interviewController.createInterview.bind(interviewController)));
router.get("/", asyncWrapper(interviewController.getMyInterviews.bind(interviewController)));
router.get("/upcoming", asyncWrapper(interviewController.getUpcomingInterviews.bind(interviewController)));
router.patch("/:id", asyncWrapper(interviewController.updateInterview.bind(interviewController)));
router.delete("/:id", asyncWrapper(interviewController.deleteInterview.bind(interviewController)));

export default router;
