import mongoose from "mongoose"

const reportSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    location: {
      type: String,
      required: true
    },
    image: {
      data: Buffer,
      contentType: String
    },
    status: {
      type: String,
      enum: ["pending", "verified", "collected"],
      default: "collected" 
    }
  },
  { timestamps: true }
)

export default mongoose.model("Report", reportSchema)
