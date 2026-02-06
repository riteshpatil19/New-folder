import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
  email: { type: String, unique: true, required: true },
  username: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  role: { type: String, default: "user" },
  points: { type: Number, default: 0 }
})

export default mongoose.model("User", userSchema)
