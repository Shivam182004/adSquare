import axios from "axios";
import FormData from "form-data";
import { getGridFSBucket } from "../config/gridfsClient.js";

/**
 * Generates an AI image using Stability AI and stores it in MongoDB GridFS.
 * @param {string} adPrompt - The prompt for the AI image.
 * @returns {string} - Pseudo URL in the format "gridfs:<fileId>"
 */
export const generateAiImage = async (adPrompt) => {
  if (!adPrompt?.trim()) throw new Error("Ad prompt is required");

  try {
    const formData = new FormData();
    formData.append("prompt", adPrompt);
    formData.append("output_format", "jpeg");
    formData.append("steps", "100");
    formData.append("width", "1024");
    formData.append("height", "1920");

    // Call Stability AI API
    const aiResponse = await axios.post(
      "https://api.stability.ai/v2beta/stable-image/generate/core",
      formData,
      {
        headers: {
          ...formData.getHeaders(),
          Authorization: `Bearer ${process.env.STABILITY_API_KEY}`,
          Accept: "image/*",
        },
        responseType: "arraybuffer", // Raw image buffer
      }
    );

    if (aiResponse.status !== 200) throw new Error("Failed to generate image from Stability AI.");

    const imageBuffer = Buffer.from(aiResponse.data);

    // Store image in MongoDB GridFS
    const bucket = getGridFSBucket();
    if (!bucket) throw new Error("GridFS bucket not initialized");

    const uploadStream = bucket.openUploadStream(`ai_image_${Date.now()}.jpeg`, {
      contentType: "image/jpeg",
    });

    const fileId = uploadStream.id;

    await new Promise((resolve, reject) => {
      uploadStream.once("finish", resolve);
      uploadStream.once("error", reject);
      uploadStream.end(imageBuffer);
    });

    // Return pseudo GridFS URL
    return `gridfs:${fileId.toString()}`;
  } catch (error) {
    console.error("AI Image Generation Error:", error);
    throw new Error("Failed to generate and store AI image.");
  }
};
