import Report from "../models/Report.js"

/* =========================
   CREATE REPORT
========================= */
export const createReport = async (req, res) => {
  try {
    const { location, image } = req.body

    if (!location || !image) {
      return res.status(400).json({
        message: "Location and image required"
      })
    }

    const matches = image.match(/^data:(.+);base64,(.+)$/)
    if (!matches) {
      return res.status(400).json({
        message: "Invalid image format"
      })
    }

    const buffer = Buffer.from(matches[2], "base64")

    const report = await Report.create({
      userId: req.user._id || req.user.id,
      location,
      image: {
        data: buffer,
        contentType: matches[1]
      },
      status: "pending"
    })

    res.status(201).json({
      _id: report._id,
      location: report.location,
      status: report.status,
      createdAt: report.createdAt
    })
  } catch (error) {
    console.error("CREATE REPORT ERROR:", error)
    res.status(500).json({
      message: "Failed to create report"
    })
  }
}

/* =========================
   GET MY REPORTS
========================= */
export const getMyReports = async (req, res) => {
  try {
    const reports = await Report.find({
      userId: req.user._id || req.user.id
    }).sort({ createdAt: -1 })

    res.json(reports)
  } catch (error) {
    console.error("GET MY REPORTS ERROR:", error)
    res.status(500).json({
      message: "Failed to fetch reports"
    })
  }
}

/* =========================
   GET COLLECTED REPORTS (USER)
========================= */
export const getCollectedReports = async (req, res) => {
  try {
    const reports = await Report.find({
      userId: req.user._id || req.user.id,
      status: "collected"
    }).sort({ createdAt: -1 })

    res.json(reports)
  } catch (error) {
    console.error("GET COLLECTED REPORTS ERROR:", error)
    res.status(500).json({
      message: "Failed to fetch collected waste"
    })
  }
}

export const getReportsRoleBased = async (req, res) => {
  const { status } = req.query
  const filter = {}

  if (req.user.role !== "admin") {
    filter.userId = req.user._id
  }

  if (status) {
    filter.status = status
  }

  const reports = await Report.find(filter)
    .populate(req.user.role === "admin" ? "userId" : "")
    .sort({ createdAt: -1 })
    .lean()

  res.json(reports)
}