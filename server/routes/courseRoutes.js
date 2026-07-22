import express from "express";
import { createCourse, getCourses, updateCourse, deleteCourse } from "../controllers/courseController.js";
import { protect } from "../middleware/auth.js";
import { roleCheck } from "../middleware/roleCheck.js";

const router = express.Router();

router.get("/", protect, getCourses);
router.post("/", protect, roleCheck("admin"), createCourse);
router.put("/:id", protect, roleCheck("admin"), updateCourse);
router.delete("/:id", protect, roleCheck("admin"), deleteCourse);

export default router;
