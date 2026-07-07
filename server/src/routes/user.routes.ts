import { Router } from "express";
import { userController } from "../controllers/user.controller";
import { asyncWrapper } from "../middleware/asyncWrapper";
import { authenticate } from "../middleware/auth.middleware";
import multer from "multer";

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 2 * 1024 * 1024,
  },
});

// Public profile
router.get("/:id", asyncWrapper(userController.getProfile.bind(userController)));

// Protected profile updates
router.use(authenticate);

router.patch(
  "/",
  asyncWrapper(userController.updateProfile.bind(userController))
);

router.post(
  "/avatar",
  upload.single("avatar"),
  asyncWrapper(userController.uploadAvatar.bind(userController))
);

export default router;
