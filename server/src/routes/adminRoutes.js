import { Router } from "express";
import { getDashboard, getComplaints, updateComplaintStatus } from "../controllers/adminController.js";
import { protect, adminOnly } from "../middleware/auth.js";
const router = Router();
router.use(protect, adminOnly);
router.get("/dashboard", getDashboard);
router.get("/complaints", getComplaints);
router.patch("/complaints/:id/status", updateComplaintStatus);
export default router;
