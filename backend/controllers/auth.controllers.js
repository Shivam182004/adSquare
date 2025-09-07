import argon2 from "argon2";
import jwt from "jsonwebtoken";
import logger from "../libs/logger.js";
import errorHandler from "../utils/errorHandler.js";
import { generateReferralCode } from "../utils/referralCode.js";
import { generateId } from "../utils/generateUserId.js";
import { sendWelcomeEmail, sendEmailVerificationOtp } from "../utils/email-services.js";
import User from "../models/User.js";
import OtpLog from "../models/OtpLog.js";

//  Signup user
export const signup = async (req, res) => {
  const { name, email, password, phone, businessName, referralCode } = req.body;
  if (!name || !email || !password)
    return res.status(400).send(errorHandler(400, "Bad Request", "Please fill all required fields"));

  try {
    const existingUser = await User.findOne({ email }).lean();
    if (existingUser) return res.status(400).send(errorHandler(400, "Already Exists", "User already exists"));

    const passwordHash = await argon2.hash(password);
    const userId = generateId("USR");

    const newUser = await User.create({
      userId,
      name,
      email,
      passwordHash,
      phone: phone || null,
      businessName: businessName || null,
      referralCode: generateReferralCode(),
      referredBy: referralCode || null,
      is_active: true,
    });

    sendWelcomeEmail(email, name); // side-effect, not awaited

    return res.status(201).send({
      response: {
        data: { userId: newUser.userId, name: newUser.name, email: newUser.email },
        title: "User Created",
        message: "User created successfully",
        status: 201,
      },
    });
  } catch (error) {
    logger.error("Signup error:", error);
    return res.status(500).send(errorHandler(500, "Internal Server Error", "Server error while registering user"));
  }
};

//  Send Email Verification OTP 
export const sendEmailVerification = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).send(errorHandler(400, "Bad Request", "Email is required"));

    const existingUser = await User.findOne({ email }).lean();
    if (existingUser) return res.status(400).send(errorHandler(400, "Already Exists", "User already exists"));

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const createdAt = new Date();
    const expiresAt = new Date(createdAt.getTime() + 5 * 60 * 1000);

    await OtpLog.create({
      id: generateId("OTP"),
      email,
      otp,
      is_verified: false,
      is_expired: false,
      created_at: createdAt,
      expires_at: expiresAt,
    });

    await sendEmailVerificationOtp(email, otp);

    return res.status(200).send({
      response: { data: { otp }, title: "OTP Sent", message: "OTP sent successfully", status: 200 },
    });
  } catch (error) {
    logger.error("Error sending OTP:", error);
    return res.status(500).send(errorHandler(500, "Internal Server Error", "Error sending OTP"));
  }
};

//  Verify Email OTP 
export const verifyEmailOtp = async (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) return res.status(400).send(errorHandler(400, "Bad Request", "Email and OTP are required"));

  try {
    const latestOtp = await OtpLog.findOne({ email }).sort({ created_at: -1 }).lean();
    if (!latestOtp) return res.status(404).send(errorHandler(404, "Not Found", "OTP not found"));

    const now = new Date();
    if (latestOtp.is_verified) return res.status(400).send(errorHandler(400, "Bad Request", "OTP already verified"));
    if (latestOtp.is_expired || now > new Date(latestOtp.expires_at)) {
      await OtpLog.updateOne({ id: latestOtp.id }, { is_expired: true, updated_at: new Date() });
      return res.status(400).send(errorHandler(400, "Bad Request", "OTP has expired"));
    }
    if (latestOtp.otp !== otp) return res.status(400).send(errorHandler(400, "Bad Request", "Invalid OTP"));

    await OtpLog.updateOne({ id: latestOtp.id }, { is_verified: true, updated_at: new Date() });

    return res.status(200).send({ response: { data: null, title: "OTP Verified", message: "OTP verified successfully", status: 200 } });
  } catch (error) {
    logger.error("Error verifying OTP:", error);
    return res.status(500).send(errorHandler(500, "Internal Server Error", "Error verifying OTP"));
  }
};

//  Login 
export const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).send(errorHandler(400, "Bad Request", "Email and password are required"));

  try {
    const user = await User.findOne({ email }).lean();
    if (!user) return res.status(404).send(errorHandler(404, "Not Found", "User does not exist"));

    const isValid = await argon2.verify(user.passwordHash, password);
    if (!isValid) return res.status(401).send(errorHandler(401, "Unauthorized", "Invalid credentials"));

    const secret = process.env.JWT_SECRET;
    if (!secret) throw new Error("JWT_SECRET is not defined in environment");

    const token = jwt.sign({ userId: user.userId, email: user.email }, secret, { expiresIn: "30d" });

    return res.status(200).send({
      response: { data: { token, user: { userId: user.userId, email: user.email, name: user.name } }, title: "Login Successful", message: "User logged in successfully", status: 200 },
    });
  } catch (error) {
    logger.error("Login error:", error);
    return res.status(500).send(errorHandler(500, "Internal Server Error", "Server error while logging in"));
  }
};

// Get User Details 
export const getUser = async (req, res) => {
  try {
    const { userId } = req.user;
    if (!userId) return res.status(400).send(errorHandler(400, "Bad Request", "User ID missing in token"));

    const user = await User.findOne({ userId }).lean();
    if (!user) return res.status(404).send(errorHandler(404, "Not Found", "User does not exist"));

    return res.status(200).send({
      response: {
        data: {
          userId: user.userId,
          email: user.email,
          name: user.name,
          phone: user.phone || null,
          businessName: user.businessName || null,
          referralCode: user.referralCode,
          referredBy: user.referredBy || null,
          is_active: user.is_active,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
        },
        title: "User Details",
        message: "User details fetched successfully",
        status: 200,
      },
    });
  } catch (error) {
    logger.error("Error fetching user:", error);
    return res.status(500).send(errorHandler(500, "Internal Server Error", "Error fetching user details"));
  }
};
