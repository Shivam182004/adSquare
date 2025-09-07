import express from "express";
import { connectSSE, triggerAdCycle } from "../scheduler/adControllers.js";

const router = express.Router();

router.get("/sse/adCycle", connectSSE);
router.post("/sse/trigger", triggerAdCycle);

export default router;
