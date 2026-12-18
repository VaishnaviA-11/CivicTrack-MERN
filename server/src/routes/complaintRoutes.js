
import { Router } from "express";
import {
  createComplaint,
  getMyComplaints,
  trackComplaint
} from "../controllers/complaintController.js";
import { protect, citizenOnly } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = Router();

// Public route: anyone with a tracking ID can track a complaint
router.get("/track/:trackingId", trackComplaint);

// Protected routes: citizens must log in
router.use(protect, citizenOnly);

router.post("/", upload.single("image"), createComplaint);
router.get("/my", getMyComplaints);

export default router;
