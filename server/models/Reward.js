import mongoose from "mongoose"

const rewardSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    points: Number,
    reason: String
  },
  { timestamps: true }
)

export default mongoose.model("Reward", rewardSchema)
