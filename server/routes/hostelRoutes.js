import express from "express";
import { getHostels, getBlocks } from "../controllers/hostelController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/", protect, getHostels);
router.get("/blocks", protect, getBlocks);

export default router;
