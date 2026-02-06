import mongoose from "mongoose"

const otpSchema = new mongoose.Schema({
  email: String,
  otp: String,
  verified: { type: Boolean, default: false }
})

export default mongoose.model("OTP", otpSchema)
