import express from "express";
import {
  setMessSubscription,
  getMyMessSubscriptions,
  getAllMessSubscriptions,
} from "../controllers/messController.js";
import { protect } from "../middleware/auth.js";
import { roleCheck } from "../middleware/roleCheck.js";

const router = express.Router();

router.post("/", protect, roleCheck("student"), setMessSubscription);
router.get("/my", protect, roleCheck("student"), getMyMessSubscriptions);
router.get("/", protect, roleCheck("admin"), getAllMessSubscriptions);

export default router;
