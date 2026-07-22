import express from "express";
import {
  enrollInCourse,
  getMyEnrollments,
  getCourseRoster,
  dropCourse,
} from "../controllers/enrollmentController.js";
import { protect } from "../middleware/auth.js";
import { roleCheck } from "../middleware/roleCheck.js";

const router = express.Router();

router.post("/", protect, roleCheck("student"), enrollInCourse);
router.get("/my", protect, roleCheck("student"), getMyEnrollments);
router.get("/course/:courseId", protect, roleCheck("faculty", "admin"), getCourseRoster);
router.put("/:id/drop", protect, roleCheck("student"), dropCourse);

export default router;
