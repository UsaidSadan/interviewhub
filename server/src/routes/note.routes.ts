import { Router } from "express";
import { noteController } from "../controllers/note.controller";
import { asyncWrapper } from "../middleware/asyncWrapper";
import { validate } from "../middleware/validate";
import { authenticate } from "../middleware/auth.middleware";
import { createNoteSchema, updateNoteSchema } from "../validators/note.validator";

const router = Router();

// All note routes are protected
router.use(authenticate);

router.post(
  "/",
  validate(createNoteSchema),
  asyncWrapper(noteController.create.bind(noteController))
);

router.get("/", asyncWrapper(noteController.list.bind(noteController)));

router.get("/:id", asyncWrapper(noteController.get.bind(noteController)));

router.patch(
  "/:id",
  validate(updateNoteSchema),
  asyncWrapper(noteController.update.bind(noteController))
);

router.delete("/:id", asyncWrapper(noteController.delete.bind(noteController)));

export default router;
