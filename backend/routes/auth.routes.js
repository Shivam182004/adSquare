import express from "express";
import {
  signup,
  login,
  sendEmailVerification,
  verifyEmailOtp,
  getUser
} from "../controllers/auth.controllers.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";


const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/send-email-otp",sendEmailVerification);
router.post("/verify-email-otp",verifyEmailOtp);
router.get("/get-user",authMiddleware,getUser)

export default router;
