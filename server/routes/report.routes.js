import express from "express"
import authMiddleware from "../middleware/authMiddleware.js"
import adminMiddleware from "../middleware/adminMiddleware.js"

import {
  createReport,
  getMyReports,
  getCollectedReports
} from "../controllers/report.controller.js"

const router = express.Router()


router.post("/", authMiddleware, createReport)

router.get("/my", authMiddleware, getMyReports)


router.get("/collected", authMiddleware, getCollectedReports)


router.get("/all", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const reports = await (await import("../models/Report.js")).default
      .find()
      .populate("userId", "name email")
      .sort({ createdAt: -1 })

    res.json(reports)
  } catch (error) {
    console.error("GET ALL REPORTS ERROR:", error)
    res.status(500).json({
      message: "Failed to fetch all reports"
    })
  }
})

export default router
