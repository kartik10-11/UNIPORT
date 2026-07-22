import express from "express";
import {
  markAttendance,
  getMyAttendance,
  getCourseAttendance,
} from "../controllers/attendanceController.js";
import { protect } from "../middleware/auth.js";
import { roleCheck } from "../middleware/roleCheck.js";

const router = express.Router();

router.post("/", protect, roleCheck("faculty"), markAttendance);
router.get("/my", protect, roleCheck("student"), getMyAttendance);
router.get("/course/:courseId", protect, roleCheck("faculty", "admin"), getCourseAttendance);

export default router;
