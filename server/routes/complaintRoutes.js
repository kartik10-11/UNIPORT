import express from "express";
import {
  createComplaint,
  getMyComplaints,
  getAllComplaints,
  resolveComplaint,
} from "../controllers/complaintController.js";
import { protect } from "../middleware/auth.js";
import { roleCheck } from "../middleware/roleCheck.js";

const router = express.Router();

router.post("/", protect, roleCheck("student"), createComplaint);
router.get("/my", protect, roleCheck("student"), getMyComplaints);
router.get("/", protect, roleCheck("admin"), getAllComplaints);
router.put("/:id/resolve", protect, roleCheck("admin"), resolveComplaint);

export default router;
