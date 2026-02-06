import express from "express"
import dotenv from "dotenv"
import cors from "cors"

import connectDB from "./database/db.js"
import authRoutes from "./routes/auth.routes.js"
import reportRoutes from "./routes/report.routes.js"
import adminRoutes from "./routes/admin.routes.js"
import userRoutes from "./routes/user.routes.js"

dotenv.config()

const app = express()

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true
  })
)

app.use(express.json({ limit: "10mb" }))

connectDB()

app.use("/api/auth", authRoutes)
app.use("/api/reports", reportRoutes)

// 🔥 ADD THESE TWO LINES
app.use("/api/admin", adminRoutes)
app.use("/api/users", userRoutes)

app.get("/", (req, res) => {
  res.send("Backend running successfully")
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
})
