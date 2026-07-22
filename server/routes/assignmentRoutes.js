import express from "express";
import {
  createAssignment,
  getCourseAssignments,
  getMyAssignments,
} from "../controllers/assignmentController.js";
import { protect } from "../middleware/auth.js";
import { roleCheck } from "../middleware/roleCheck.js";

const router = express.Router();

router.post("/", protect, roleCheck("faculty"), createAssignment);
router.get("/my", protect, roleCheck("student"), getMyAssignments);
router.get("/course/:courseId", protect, roleCheck("faculty", "student", "admin"), getCourseAssignments);

export default router;
