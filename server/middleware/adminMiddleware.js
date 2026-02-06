import Report from "../models/Report.js"
import User from "../models/User.js"

const adminMiddleware = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access only" })
  }
  next()
}

export const getPendingReports = async (req, res) => {
  try {
    const reports = await Report.find({ status: "collected" })
      .populate("userId", "name email")
      .sort({ createdAt: -1 })

    res.json(reports)
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch reports" })
  }
}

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

    // +5 points
    await User.findByIdAndUpdate(report.userId, {
      $inc: { points: 5 }
    })

    res.json({ message: "Report verified & points added" })
  } catch (error) {
    res.status(500).json({ message: "Verification failed" })
  }
}

export default adminMiddleware
