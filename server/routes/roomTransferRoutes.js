import express from "express";
import {
  requestRoomTransfer,
  getMyRoomTransfers,
  getAllRoomTransfers,
  updateRoomTransferStatus,
} from "../controllers/roomTransferController.js";
import { protect } from "../middleware/auth.js";
import { roleCheck } from "../middleware/roleCheck.js";

const router = express.Router();

router.post("/", protect, roleCheck("student"), requestRoomTransfer);
router.get("/my", protect, roleCheck("student"), getMyRoomTransfers);
router.get("/", protect, roleCheck("admin"), getAllRoomTransfers);
router.put("/:id/status", protect, roleCheck("admin"), updateRoomTransferStatus);

export default router;
