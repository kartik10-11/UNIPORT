import express from "express";
import {
  requestTranscript,
  getMyTranscriptRequests,
  getAllTranscriptRequests,
  updateTranscriptStatus,
} from "../controllers/transcriptController.js";
import { protect } from "../middleware/auth.js";
import { roleCheck } from "../middleware/roleCheck.js";

const router = express.Router();

router.post("/", protect, roleCheck("student"), requestTranscript);
router.get("/my", protect, roleCheck("student"), getMyTranscriptRequests);
router.get("/", protect, roleCheck("admin"), getAllTranscriptRequests);
router.put("/:id/status", protect, roleCheck("admin"), updateTranscriptStatus);

export default router;
