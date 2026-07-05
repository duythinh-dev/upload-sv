import { Router } from "express";
import {
  deleteImageController,
  getImageController,
  uploadImageController,
} from "../controllers/upload.controller";
import multer from "multer";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

router.delete<{ folder: string; filename: string }>(
  "/images/:folder/:filename",
  deleteImageController,
);

router.post(
  "/upload",
  upload.single("image"),
  authMiddleware,
  uploadImageController,
);
router.get("/images/:folder/:filename", getImageController);

export default router;
