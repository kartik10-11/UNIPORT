import express from "express";
import { getDepartments, createDepartment } from "../controllers/departmentController.js";
import { protect } from "../middleware/auth.js";
import { roleCheck } from "../middleware/roleCheck.js";

const router = express.Router();

router.get("/", getDepartments);
router.post("/", protect, roleCheck("admin"), createDepartment);

export default router;
