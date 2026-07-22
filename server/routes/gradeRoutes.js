import express from "express";
import { addGrade, getMyGrades, getCourseGrades } from "../controllers/gradeController.js";
import { protect } from "../middleware/auth.js";
import { roleCheck } from "../middleware/roleCheck.js";

const router = express.Router();

router.post("/", protect, roleCheck("faculty"), addGrade);
router.get("/my", protect, roleCheck("student"), getMyGrades);
router.get("/course/:courseId", protect, roleCheck("faculty", "admin"), getCourseGrades);

export default router;
