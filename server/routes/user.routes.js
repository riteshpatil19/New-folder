import express from "express"
import { protect } from "../middleware/authMiddleware.js"
import User from "../models/User.js"

const router = express.Router()

router.get("/profile", protect, (req, res) => {
  res.json({
    message: "User profile data",
    user: req.user
  })
})

router.get("/leaderboard", async (req, res) => {
  const users = await User.find()
    .select("name points")
    .sort({ points: -1 })

  res.json(users)
})

export default router
