import express from "express";
import { recommendation } from "../controllers/recommendationController.js";

const router = express.Router();

// AI Recommendation
router.post("/", recommendation);

export default router;