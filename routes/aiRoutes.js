import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import {
  uploadResume,
  enhanceJobDescription,
  enhanceProfessionalSummary,
} from "../controllers/aiController.js";

const router = express.Router();

router.post("/enhance-pro-sum", protect, enhanceProfessionalSummary);
router.post("/enhance-job-desc", protect, enhanceJobDescription);
router.post("/upload-resume", protect, uploadResume);

export default router;
