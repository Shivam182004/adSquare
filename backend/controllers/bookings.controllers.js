import crypto from "crypto";
import mongoose from "mongoose";
import { razorpay } from "../config/razorpay.js";
import { generateId } from "../utils/generateUserId.js";
import { generateAiImage } from "../utils/generateAiImages.js";
import errorHandler from "../utils/errorHandler.js";

import Screen from "../models/Screen.js";
import Booking from "../models/Booking.js";
import { getGridFSBucket } from "../config/gridfsClient.js";

// Map pseudo GridFS URL to API file endpoint
const mapGridFsUrl = (url) =>
  url?.startsWith("gridfs:")
    ? `${process.env.BASE_URL}/api/v1/files/${url.replace("gridfs:", "")}`
    : url || null;

// GET ALL SCREENS 
export const getScreens = async (_req, res) => {
  try {
    const screens = await Screen.find({}).lean();
    return res.status(200).send({
      response: {
        data: screens,
        title: "Screens Fetched",
        message: "All Screens Fetched Successfully",
        status: 200,
      },
    });
  } catch (error) {
    console.error("Get All Screens error:", error);
    return res
      .status(500)
      .send(errorHandler(500, "Internal Server Error", "Server Error While Fetching Screens"));
  }
};

// GET SLOTS BY SCREEN ID 
export const getSlotsByScreenId = async (req, res) => {
  try {
    const { screenId } = req.query;
    if (!screenId) {
      return res.status(400).send(errorHandler(400, "Bad Request", "Screen ID is required"));
    }

    const screen = await Screen.findOne({ screenId }).lean();
    if (!screen) {
      return res.status(404).send(errorHandler(404, "Not Found", "Screen does not exist"));
    }

    return res.status(200).send({
      response: {
        data: { screenId: screen.screenId, name: screen.name, slots: screen.slots || [] },
        title: "Slots Fetched",
        message: "Slots Fetched Successfully",
        status: 200,
      },
    });
  } catch (error) {
    console.error("Get Slots by Screen ID error:", error);
    return res
      .status(500)
      .send(errorHandler(500, "Internal Server Error", "Server Error While Fetching Slots"));
  }
};

// GENERATE AI IMAGE 
export const generateAiImageApi = async (req, res) => {
  const { adPrompt } = req.body;
  if (!adPrompt) {
    return res.status(400).send(errorHandler(400, "Bad Request", "Ad prompt is required"));
  }

  try {
    const adImageUrl = await generateAiImage(adPrompt);
    return res.status(200).send({
      response: {
        data: { adImageUrl },
        title: "AI Image Generated",
        message: "AI image generated successfully.",
        status: 200,
      },
    });
  } catch (error) {
    console.error("AI Image Generation Error:", error);
    return res
      .status(500)
      .send(errorHandler(500, "Internal Server Error", "Failed to generate AI image"));
  }
};

// UPLOAD TO GRIDFS 
const uploadToGridFS = (bucket, file) =>
  new Promise((resolve, reject) => {
    const up = bucket.openUploadStream(file.originalname, { contentType: file.mimetype });
    const fileId = up.id;

    up.once("finish", () => resolve(fileId));
    up.once("error", reject);
    up.end(file.buffer);
  });

// BOOK SLOT 
export const bookSlot = async (req, res) => {
  try {
    if (!req.user?.userId || !req.user?.email) {
      return res.status(401).send(errorHandler(401, "Unauthorized", "Login required"));
    }

    const { screenId, slotId } = req.query;
    const { campaignName, adDetails } = req.body;

    if (!campaignName?.trim() || !adDetails?.trim() || !screenId || !slotId) {
      return res.status(400).send(
        errorHandler(400, "Bad Request", "screenId, slotId, campaignName and adDetails are required")
      );
    }

    let adImageUrl = req.body.adImageUrl?.trim() || null;
    let adVideoUrl = req.body.adVideoUrl?.trim() || null;

    // Handle file upload (image/video)
    if (req.file) {
      const isVideo = req.file.mimetype?.startsWith("video/");
      const bucket = getGridFSBucket();
      if (!bucket) {
        return res
          .status(500)
          .send(errorHandler(500, "Internal Server Error", "Upload storage not initialized"));
      }
      const fileId = await uploadToGridFS(bucket, req.file);
      const pseudoUrl = `gridfs:${fileId.toString()}`;
      if (isVideo) adVideoUrl = pseudoUrl;
      else adImageUrl = pseudoUrl;
    }

    if (!adImageUrl && !adVideoUrl) {
      return res.status(400).send(errorHandler(400, "Bad Request", "Provide an ad image or video"));
    }

    const screen = await Screen.findOne({ screenId });
    if (!screen) {
      return res.status(404).send(errorHandler(404, "Not Found", "Screen not found"));
    }

    const slot = (screen.slots || []).find((s) => s.slotId === slotId);
    if (!slot) {
      return res.status(404).send(errorHandler(404, "Not Found", "Slot not found"));
    }

    const slotPrice = Number(slot.price);
    if (!slotPrice || slotPrice <= 0) {
      return res.status(400).send(errorHandler(400, "Bad Request", "Invalid slot price"));
    }

    if (!Array.isArray(slot.bookings)) slot.bookings = [];
    if (slot.bookings.length >= 6) {
      return res.status(400).send(errorHandler(400, "Bad Request", "This slot is fully booked (6/6)"));
    }

    // Razorpay order
    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(slotPrice * 100),
      currency: "INR",
      receipt: generateId("RECEIPT"),
    });

    // Booking transaction
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
      const bookingId = generateId("BOOK");

      await Booking.create({
        bookingId,
        userId: req.user.userId,
        slotId,
        email: req.user.email.toLowerCase(),
        screenId: screen.screenId,
        price: slotPrice,
        campaignName: campaignName.trim(),
        adDetails: adDetails.trim(),
        adImageUrl,
        adVideoUrl,
        razorpayOrderId: razorpayOrder.id,
        status: "PENDING",
      });

      slot.bookings.push({
        bookingId,
        userId: req.user.userId,
        adImageUrl,
        adVideoUrl,
        adDetails: adDetails.trim(),
        status: "PENDING",
      });

      screen.markModified("slots");
      await screen.save();

      await session.commitTransaction();
      session.endSession();

      return res.status(201).send({
        response: {
          data: {
            bookingId,
            razorpayOrderId: razorpayOrder.id,
            amount: slotPrice,
            currency: "INR",
            adImageUrl: mapGridFsUrl(adImageUrl),
            adVideoUrl: mapGridFsUrl(adVideoUrl),
          },
          title: "Booking Initialized",
          message: "Booking successfully initialized. Proceed to payment.",
          status: 201,
        },
      });
    } catch (err) {
      await session.abortTransaction();
      session.endSession();
      throw err;
    }
  } catch (error) {
    console.error("Booking error:", error);
    return res.status(500).send(errorHandler(500, "Internal Server Error", "Internal Server Error"));
  }
};

// VERIFY PAYMENT 
export const verifyPayment = async (req, res) => {
  try {
    const { razorpayPaymentId, razorpayOrderId, razorpaySignature, bookingId } = req.body;

    if (!razorpayPaymentId || !razorpayOrderId || !razorpaySignature || !bookingId) {
      return res
        .status(400)
        .send(errorHandler(400, "Bad Request", "All payment details and booking ID are required"));
    }

    // Verify Razorpay signature
    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpayOrderId}|${razorpayPaymentId}`)
      .digest("hex");

    if (generatedSignature !== razorpaySignature) {
      return res.status(400).send(errorHandler(400, "Bad Request", "Invalid payment signature"));
    }

    const booking = await Booking.findOne({ bookingId });
    if (!booking) {
      return res.status(404).send(errorHandler(404, "Not Found", "Booking not found"));
    }

    booking.status = "CONFIRMED";
    booking.razorpayPaymentId = razorpayPaymentId;
    await booking.save();

    // Update slot status inside screen
    const screen = await Screen.findOne({ screenId: booking.screenId });
    if (screen) {
      const slot = (screen.slots || []).find((s) => s.slotId === booking.slotId);
      if (slot?.bookings?.length) {
        slot.bookings = slot.bookings.map((b) =>
          String(b.bookingId) === String(bookingId)
            ? { ...(b.toObject?.() ?? b), status: "CONFIRMED" }
            : b
        );
        screen.markModified("slots");
        await screen.save();
      }
    }

    return res.status(200).send({
      response: {
        message: "Payment verified and booking confirmed.",
        bookingId,
        razorpayPaymentId,
        status: "CONFIRMED",
      },
    });
  } catch (error) {
    console.error("Payment verification error:", error);
    return res
      .status(500)
      .send(errorHandler(500, "Internal Server Error", "Please try again later."));
  }
};

// GET BOOKINGS BY EMAIL 
export const getBookingsByEmail = async (req, res) => {
  const { email } = req.query;
  if (!email) {
    return res.status(400).send(errorHandler(400, "Bad Request", "Email is required"));
  }

  try {
    const bookings = await Booking.find({ email: email.toLowerCase().trim() }).lean();
    if (!bookings.length) {
      return res.status(404).send(errorHandler(404, "Not Found", "No bookings found for the provided email"));
    }

    return res.status(200).send({
      response: {
        data: bookings,
        title: "Bookings Fetched",
        message: "Bookings fetched successfully for the provided email",
        status: 200,
      },
    });
  } catch (error) {
    console.error("Get Bookings by Email error:", error);
    return res
      .status(500)
      .send(errorHandler(500, "Internal Server Error", "Server error while fetching bookings"));
  }
};
