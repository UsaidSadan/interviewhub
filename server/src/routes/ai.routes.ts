import { Router } from "express";
import { aiController } from "../controllers/ai.controller";
import { authenticate } from "../middleware/auth.middleware";
import { asyncWrapper } from "../middleware/asyncWrapper";

const router = Router();

router.use(authenticate);

// Non-streaming endpoint
router.post("/chat", asyncWrapper(aiController.chat.bind(aiController)));

// Streaming endpoint
router.post("/chat/stream", aiController.streamChat.bind(aiController)); // Not wrapped because it handles its own stream completion

export default router;
