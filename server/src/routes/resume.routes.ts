import { Router } from "express";
import { resumeController } from "../controllers/resume.controller";
import { asyncWrapper } from "../middleware/asyncWrapper";
import { authenticate } from "../middleware/auth.middleware";
import multer from "multer";

const router = Router();

// Configure multer to store files in memory
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit here as well
  },
});

router.use(authenticate);

router.post(
  "/",
  upload.single("file"), // Look for 'file' in multipart/form-data
  asyncWrapper(resumeController.upload.bind(resumeController))
);

router.get("/", asyncWrapper(resumeController.list.bind(resumeController)));

router.delete("/:id", asyncWrapper(resumeController.delete.bind(resumeController)));

export default router;
