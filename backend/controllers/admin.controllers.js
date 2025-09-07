import crypto from "crypto";
import argon2 from "argon2";
import jwt from "jsonwebtoken";
import errorHandler from "../utils/errorHandler.js";
import { generateId } from "../utils/generateUserId.js";
import Admin from "../models/Admin.js";
import Screen from "../models/Screen.js";
import { getGridFSBucket } from "../config/gridfsClient.js";

// Admin Signup
export const adminSignup = async (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).send(errorHandler(400, "Bad Request", "Please fill all required fields"));

  try {
    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) return res.status(400).send(errorHandler(400, "Already Exists", "Admin already exists"));

    const password = crypto.randomBytes(5).toString("hex");
    const passwordHash = await argon2.hash(password);
    const adminId = generateId("ADM");

    const newAdmin = await Admin.create({ adminId, name, email, passwordHash });

    res.status(201).send({
      response: {
        data: { adminId: newAdmin.adminId, name: newAdmin.name, email: newAdmin.email, password },
        title: "Admin Created",
        message: "Admin created successfully",
        status: 201
      }
    });
  } catch (error) {
    console.error("Admin Signup error:", error);
    return res.status(500).send(errorHandler(500, "Internal Server Error", "Server error while registering the admin"));
  }
};

// Admin Login
export const adminLogin = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).send(errorHandler(400, "Bad Request", "Email and password are required"));

  try {
    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(404).send(errorHandler(404, "Not Found", "Admin does not exist"));

    const isPasswordValid = await argon2.verify(admin.passwordHash, password);
    if (!isPasswordValid) return res.status(401).send(errorHandler(401, "Unauthorized", "Invalid credentials"));

    const token = jwt.sign({ adminId: admin.adminId, email: admin.email }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.status(200).send({
      response: {
        data: { token, admin: { adminId: admin.adminId, name: admin.name, email: admin.email } },
        title: "Login Successful",
        message: "Admin logged in successfully",
        status: 200
      }
    });
  } catch (error) {
    console.error("Admin Login error:", error);
    return res.status(500).send(errorHandler(500, "Internal Server Error", "Server error while logging in"));
  }
};

// Create Screen
export const createScreen = async (req, res) => {
  try {
    let photoId = null;
    if (req.file) {
      const gfsBucket = getGridFSBucket();
      const uploadStream = gfsBucket.openUploadStream(req.file.originalname, { contentType: req.file.mimetype });
      uploadStream.end(req.file.buffer);
      await new Promise((resolve, reject) => {
        uploadStream.on("finish", () => { photoId = uploadStream.id; resolve(); });
        uploadStream.on("error", reject);
      });
    }

    const newScreen = new Screen({
      screenId: generateId("SCR"),
      name: req.body.name,
      description: req.body.description,
      location_name: req.body.location_name,
      latitude: req.body.latitude,
      longitude: req.body.longitude,
      is_available: req.body.is_available,
      daily_traffic: req.body.daily_traffic,
      screen_size: req.body.screen_size,
      screen_type: req.body.screen_type,
      screen_resolution: req.body.screen_resolution,
      supported_format: req.body.supported_format,
      photoId
    });

    await newScreen.save();
    res.status(201).json({ message: "Screen created successfully", screen: { ...newScreen.toObject(), photoUrl: photoId ? `${process.env.BASE_URL}/api/v1/files/${photoId}` : null } });
  } catch (error) {
    console.error("Create Screen error:", error);
    res.status(500).json({ message: "Error creating screen", error: error.message });
  }
};

// Create Slot
export const createSlot = async (req, res) => {
  try {
    const { screenId, startTime, endTime, price, date } = req.body;
    if (!screenId || !startTime || !endTime || !price || !date) return res.status(400).send(errorHandler(400, "Bad Request", "Please fill all required fields"));
    if (isNaN(price)) return res.status(400).send(errorHandler(400, "Bad Request", "Price must be a valid number"));

    const screen = await Screen.findOne({ screenId });
    if (!screen) return res.status(404).send(errorHandler(404, "Not Found", "Screen does not exist"));

    const newSlot = { slotId: generateId("SLT"), startTime, endTime, price: parseFloat(price), date, isBooked: false };
    screen.slots.push(newSlot);
    await screen.save();

    res.status(201).send({ response: { data: newSlot, title: "Slot Created", message: "Slot created successfully", status: 201 } });
  } catch (error) {
    console.error("Create Slot error:", error);
    return res.status(500).send(errorHandler(500, "Internal Server Error", "Server error while creating the slot"));
  }
};

// Get All Screens
export const getAllScreens = async (req, res) => {
  try {
    const screens = await Screen.find();
    res.status(200).send({ response: { data: screens, title: "Screens Fetched", message: "All screens fetched successfully", status: 200 } });
  } catch (error) {
    console.error("Get All Screens error:", error);
    return res.status(500).send(errorHandler(500, "Internal Server Error", "Server error while fetching screens"));
  }
};

// Get Slots by Screen ID
export const getSlotsByScreenId = async (req, res) => {
  try {
    const screenId = req.params.screenId || req.query.screenId;
    if (!screenId) return res.status(400).send(errorHandler(400, "Bad Request", "Screen ID is required"));

    const screen = await Screen.findOne({ screenId });
    if (!screen) return res.status(404).send(errorHandler(404, "Not Found", "Screen not found"));

    res.status(200).send({ response: { data: { screenId: screen.screenId, name: screen.name, slots: screen.slots || [] }, title: "Slots Fetched", message: "Slots fetched successfully", status: 200 } });
  } catch (error) {
    console.error("Get Slots by Screen ID error:", error);
    return res.status(500).send(errorHandler(500, "Internal Server Error", "Server error while fetching slots"));
  }
};

// Generate Weekly Slots
export const generateWeeklySlots = async (req, res) => {
  try {
    const { screenId, price } = req.body;
    if (!screenId || !price || isNaN(price)) return res.status(400).send(errorHandler(400, "Bad Request", "screenId and valid price are required"));

    const screen = await Screen.findOne({ screenId });
    if (!screen) return res.status(404).send(errorHandler(404, "Not Found", "Screen does not exist"));

    const now = new Date();
    for (let day = 0; day < 7; day++) {
      const dateStr = new Date(now.getFullYear(), now.getMonth(), now.getDate() + day).toISOString().split("T")[0];
      for (let hour = 9; hour < 24; hour++) {
        screen.slots.push({
          slotId: generateId("SLT"),
          date: dateStr,
          startTime: `${hour.toString().padStart(2, "0")}:00`,
          endTime: `${(hour + 1).toString().padStart(2, "0")}:00`,
          price: parseFloat(price),
          isBooked: false
        });
      }
    }
    await screen.save();
    res.status(201).send({ response: { data: screen.slots, title: "Weekly Slots Created", message: "1-week time slots generated successfully", status: 201 } });
  } catch (error) {
    console.error("Generate Weekly Slots error:", error);
    return res.status(500).send(errorHandler(500, "Internal Server Error", "Error generating weekly slots"));
  }
};
