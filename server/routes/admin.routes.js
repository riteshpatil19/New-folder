import express from "express"
import authMiddleware from "../middleware/authMiddleware.js"
import adminMiddleware from "../middleware/adminMiddleware.js"

import {
  getPendingReports,
  verifyReport
} from "../controllers/admin.controller.js"

const router = express.Router()

/* =========================
   ADMIN DASHBOARD
========================= */
router.get("/dashboard", authMiddleware, adminMiddleware, (req, res) => {
  res.json({
    message: "Welcome Admin",
    user: req.user
  })
})

/* =========================
   ADMIN REPORTS
========================= */

// Get all pending (collected) reports
router.get("/reports", authMiddleware, adminMiddleware, getPendingReports)

// Same as /reports (optional, keep if UI uses it)
router.get("/pending", authMiddleware, adminMiddleware, getPendingReports)

// Verify report
router.put("/verify/:id", authMiddleware, adminMiddleware, verifyReport)

export default router
