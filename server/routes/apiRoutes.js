import { Router } from "express";
import { getHealth, postInquiry } from "../controllers/inquiryController.js";
import { inquiryRateLimiter } from "../middleware/security.js";

const router = Router();

router.get("/health", getHealth);
router.post("/inquiries", inquiryRateLimiter, postInquiry);

export default router;
