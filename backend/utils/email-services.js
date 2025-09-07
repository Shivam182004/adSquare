import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import logger from "../libs/logger.js";

// Get the current directory name in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "adzone.dooh@gmail.com",
    pass: "pasltlhiauqavmvj",
  },
});

transporter.verify((error, success) => {
  if (error) {
    logger.error("Email transporter failed to connect:", error);
  } else {
    logger.info("Email transporter is ready to send emails");
  }
});

export const sendWelcomeEmail = async (toEmail, userName) => {
  try {
    const templatePath = path.join(
      __dirname,
      "../templates",
      "welcomeEmail.html"
    );
    let emailHtml = fs.readFileSync(templatePath, "utf-8");

    // Replace variable
    emailHtml = emailHtml.replace("{{ user_name }}", userName);

    const mailOptions = {
      from: `"Your Website" <${process.env.EMAIL_USER}>`,
      to: toEmail,
      subject: "Welcome to Our Website!",
      html: emailHtml,
    };

    const info = await transporter.sendMail(mailOptions);

    return info;
  } catch (error) {
    throw error;
  }
};

export const sendEmailVerificationOtp = async (toEmail, otpCode) => {
  try {
    const templatePath = path.join(
      __dirname,
      "../templates",
      "emailVerification.html"
    );
    
    let htmlTemplate = fs.readFileSync(templatePath, "utf8");

    htmlTemplate = htmlTemplate
      .replace("{{ otp_code }}", otpCode);

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: toEmail,
      subject: "Verify Your Email Address",
      html: htmlTemplate,
    };

    const info = await transporter.sendMail(mailOptions);
    return info;
  } catch (error) {
    throw error;
  }
};
