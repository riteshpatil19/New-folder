import Report from "../models/Report.js"
import User from "../models/User.js"

/* =========================
   GET ALL REPORTS (ADMIN)
========================= */
export const getAllReports = async (req, res) => {
  try {
    const reports = await Report.find()
      .populate("userId", "username email")
      .sort({ createdAt: -1 })

    res.json(reports)
  } catch (error) {
    console.error("GET ALL REPORTS ERROR:", error)
    res.status(500).json({ message: "Failed to fetch reports" })
  }
}

/* =========================
   GET COLLECTED REPORTS (PENDING VERIFY)
========================= */
export const getPendingReports = async (req, res) => {
  try {
    const reports = await Report.find({ status: "collected" })
      .populate("userId", "username email")
      .sort({ createdAt: -1 })

    res.json(reports)
  } catch (error) {
    console.error("GET PENDING REPORTS ERROR:", error)
    res.status(500).json({ message: "Failed to fetch pending reports" })
  }
}

/* =========================
   VERIFY REPORT + ADD POINTS
========================= */
export const verifyReport = async (req, res) => {
  try {
    const report = await Report.findById(req.params.id)

    if (!report) {
      return res.status(404).json({ message: "Report not found" })
    }

    if (report.status === "verified") {
      return res.json({ message: "Already verified" })
    }

    report.status = "verified"
    await report.save()

    await User.findByIdAndUpdate(report.userId, {
      $inc: { points: 5 }
    })

    res.json({ message: "Report verified & points added" })
  } catch (error) {
    console.error("VERIFY REPORT ERROR:", error)
    res.status(500).json({ message: "Verification failed" })
  }
}
