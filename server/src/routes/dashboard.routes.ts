import { Router } from "express";
import { dashboardController } from "../controllers/dashboard.controller";
import { asyncWrapper } from "../middleware/asyncWrapper";
import { authenticate } from "../middleware/auth.middleware";

const router = Router();

router.use(authenticate);

router.get("/", asyncWrapper(dashboardController.getDashboard.bind(dashboardController)));

export default router;
