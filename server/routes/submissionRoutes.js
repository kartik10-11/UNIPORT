import express from "express";
import {
  submitAssignment,
  getMySubmissions,
  getSubmissionsForAssignment,
  gradeSubmission,
} from "../controllers/submissionController.js";
import { protect } from "../middleware/auth.js";
import { roleCheck } from "../middleware/roleCheck.js";

const router = express.Router();

router.post("/", protect, roleCheck("student"), submitAssignment);
router.get("/my", protect, roleCheck("student"), getMySubmissions);
router.get("/assignment/:assignmentId", protect, roleCheck("faculty", "admin"), getSubmissionsForAssignment);
router.put("/:id/grade", protect, roleCheck("faculty"), gradeSubmission);

export default router;
