import express from "express";
import {
  bookSlot,
  getScreens,
  getSlotsByScreenId,
  generateAiImageApi,
  verifyPayment,
  getBookingsByEmail
} from "../controllers/bookings.controllers.js";
import multer from "multer";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const storage = multer.memoryStorage();
const upload = multer({
  limits: { fileSize: 100 * 1024 * 1024 }, // 100 MB
});

const router = express.Router();
router.get("/get-screens", authMiddleware, getScreens);
router.post("/book-slot", authMiddleware, upload.single("adImage"), bookSlot);
router.get("/get-slots", authMiddleware, getSlotsByScreenId);
router.post("/verify-payment", authMiddleware, verifyPayment);
router.post("/create-image", authMiddleware, generateAiImageApi);
router.get("/get-bookings", getBookingsByEmail);

export default router;



// // routes/bookings.routes.js
// import express from "express";
// import {
//   bookSlot,           // MongoDB replacement for bookSlot
//   getScrens,           // MongoDB replacement for getScrens
//   getSlotsByScreenId,      // MongoDB equivalent
//   generateAiImageApi,         // MongoDB equivalent for generateAiImageApi
//   verifyPayment,           // MongoDB equivalent
//   getBookingsByEmail       // MongoDB equivalent
// } from "../controllers/bookings.controllers.js";
// import multer from "multer";
// import { authMiddleware } from "../middlewares/auth.middleware.js";

// const router = express.Router();

// // File upload setup (memory storage for in-memory processing like S3 upload)
// const storage = multer.memoryStorage();
// const upload = multer({
//   storage,
//   limits: { fileSize: 100 * 1024 * 1024 }, // 100 MB
// });

// /**
//  * @route   GET /api/bookings/screens
//  * @desc    Get all screens
//  * @access  Private
//  */
// router.get("/screens", authMiddleware, getScrens);

// /**
//  * @route   POST /api/bookings
//  * @desc    Create a new booking
//  * @access  Private
//  */
// router.post("/", authMiddleware, upload.single("adImage"), bookSlot);

// /**
//  * @route   GET /api/bookings/slots
//  * @desc    Get slots by screenId
//  * @access  Private
//  */
// router.get("/slots", authMiddleware, getSlotsByScreenId);

// /**
//  * @route   POST /api/bookings/payments/verify
//  * @desc    Verify booking payment
//  * @access  Private
//  */
// router.post("/payments/verify", authMiddleware, verifyPayment);

// /**
//  * @route   POST /api/bookings/images/create
//  * @desc    Generate AI Image for booking ad
//  * @access  Private
//  */
// router.post("/images/create", authMiddleware, generateAiImageApi);

// /**
//  * @route   GET /api/bookings/user
//  * @desc    Get bookings by authenticated user's email
//  * @access  Private
//  */
// router.get("/user", authMiddleware, getBookingsByEmail);

// export default router;
