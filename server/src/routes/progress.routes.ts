import { Router } from "express";
import { progressController } from "../controllers/progress.controller";
import { asyncWrapper } from "../middleware/asyncWrapper";
import { validate } from "../middleware/validate";
import { authenticate } from "../middleware/auth.middleware";
import { toggleProgressSchema, updateNoteSchema } from "../validators/progress.validator";

const router = Router();

// All progress routes are protected
router.use(authenticate);

// --- User Progress Routes (mounted at /api/v1/me) ---
router.get("/bookmarks", asyncWrapper(progressController.getBookmarks.bind(progressController)));
router.get("/stats", asyncWrapper(progressController.getStats.bind(progressController)));

// --- Question Action Routes (will be mounted in app.ts but could also be nested in question.routes.ts) ---
// We'll export this router and mount it at /api/v1/me and another for /api/v1/questions/:id in app.ts,
// but for cleaner routing, let's keep it simple:
// We will mount this entirely on /api/v1
// Which means endpoints will be:
// /api/v1/questions/:id/solve
// /api/v1/me/bookmarks

router.patch(
  "/questions/:id/solve",
  validate(toggleProgressSchema),
  asyncWrapper(progressController.toggleSolve.bind(progressController))
);

router.patch(
  "/questions/:id/bookmark",
  validate(toggleProgressSchema),
  asyncWrapper(progressController.toggleBookmark.bind(progressController))
);

router.patch(
  "/questions/:id/note",
  validate(updateNoteSchema),
  asyncWrapper(progressController.updateNote.bind(progressController))
);

export default router;
