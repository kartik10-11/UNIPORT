import express from "express";
import {
  createLeave,
  getMyLeaves,
  getAllLeaves,
  updateLeaveStatus,
} from "../controllers/leaveController.js";
import { protect } from "../middleware/auth.js";
import { roleCheck } from "../middleware/roleCheck.js";

const router = express.Router();

router.post("/", protect, roleCheck("student"), createLeave);
router.get("/my", protect, roleCheck("student"), getMyLeaves);
router.get("/", protect, roleCheck("admin"), getAllLeaves);
router.put("/:id/status", protect, roleCheck("admin"), updateLeaveStatus);

export default router;
