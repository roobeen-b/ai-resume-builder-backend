import express from "express";
import {
  createResume,
  deleteResume,
  updateResume,
  getResumeById,
  getUserResumes,
  getPublicResumeById,
} from "../controllers/resumeController.js";
import upload from "../middlewares/multer.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/create", protect, createResume);
router.get("/user-resumes", protect, getUserResumes);
router.get("/get/:resumeId", protect, getResumeById);
router.get("/public/:resumeId", getPublicResumeById);
router.delete("/delete/:resumeId", protect, deleteResume);
router.put("/update", protect, upload.single("image"), updateResume);

export default router;
