import express from "express";
import { saveInterestedPerson } from "../controllers/landing.controllers.js";

const router = express.Router();

// ✅ POST /api/interested
router.post("/interested", saveInterestedPerson);

export default router;
