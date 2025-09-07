import express from "express";
import { getFullAdSchedule } from "../controllers/schedule.controllers.js";

const router = express.Router();

router.get("/full/:screenId/:slotId", getFullAdSchedule);

export default router;