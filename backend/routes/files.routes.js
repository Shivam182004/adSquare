import express from "express";
import { getFileById } from "../controllers/file.controller.js";

const router = express.Router();
router.get("/:id", getFileById);

export default router;
