import nodemailer from "nodemailer"
import bcrypt from "bcryptjs"
import User from "../models/User.js"
import OTP from "../models/OTP.js"
import generateToken from "../utils/generateToken.js"

/* ================= SEND OTP ================= */
export const sendOtp = async (req, res) => {
  try {
    const { email } = req.body
    if (!email) {
      return res.status(400).json({ message: "Email required" })
    }

    console.log("EMAIL_USER:", process.env.EMAIL_USER)
    console.log("EMAIL_PASS EXISTS:", !!process.env.EMAIL_PASS)

    const otp = Math.floor(1000 + Math.random() * 9000).toString()

    await OTP.findOneAndUpdate(
      { email },
      { email, otp, verified: false },
      { upsert: true }
    )

    // ✅ TRANSPORTER DEFINED HERE
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    })

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Your OTP",
      text: `Your OTP is ${otp}`
    })

    return res.json({ message: "OTP sent successfully" })
  } catch (err) {
    console.error("SEND OTP ERROR:", err)
    return res.status(500).json({
      message: err.message || "Server error while sending OTP"
    })
  }
}

/* ================= VERIFY OTP ================= */
export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body

    const record = await OTP.findOne({ email })
    if (!record || record.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" })
    }

    record.verified = true
    await record.save()

    return res.json({ message: "OTP verified" })
  } catch (err) {
    return res.status(500).json({ message: "Server error" })
  }
}

/* ================= REGISTER ================= */
export const register = async (req, res) => {
  try {
    const { email, username, password, role } = req.body

    const otp = await OTP.findOne({ email, verified: true })
    if (!otp) {
      return res.status(403).json({ message: "Verify OTP first" })
    }

    if (await User.findOne({ email })) {
      return res.status(400).json({ message: "Email exists" })
    }

    const hashed = await bcrypt.hash(password, 10)

    const user = await User.create({
      email,
      username,
      password: hashed,
      role
    })

    const token = generateToken(user)

    return res.json({
      token,
      role: user.role,
      email: user.email
    })
  } catch (err) {
    return res.status(500).json({ message: "Registration error" })
  }
}

/* ================= LOGIN ================= */
export const login = async (req, res) => {
  try {
    const { username, password, role } = req.body

    const user = await User.findOne({ username })
    if (!user) {
      return res.status(400).json({ message: "User not found" })
    }

    if (user.role !== role) {
      return res.status(403).json({ message: "Role mismatch" })
    }

    const match = await bcrypt.compare(password, user.password)
    if (!match) {
      return res.status(400).json({ message: "Wrong password" })
    }

    const token = generateToken(user)

    return res.json({
      token,
      role: user.role,
      email: user.email
    })
  } catch (err) {
    return res.status(500).json({ message: "Login error" })
  }
}
