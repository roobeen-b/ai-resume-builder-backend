import express from "express";
import {
  registerUser,
  loginUser,
  getUserById,
  refreshAccessToken,
  logoutUser,
} from "../controllers/userController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/user", protect, getUserById);
router.post("/refresh-token", refreshAccessToken);
router.post("/logout", logoutUser);

export default router;
