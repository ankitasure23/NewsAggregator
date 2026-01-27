import mongoose from "mongoose";

const reelSchema = new mongoose.Schema(
  {
    category: { type: String, required: true },
    headline: { type: String, required: true },
    bullets: [String],
    image: String,
    source: String,
    publishedAt: Date,
    url: String
  },
  { timestamps: true }
);

export default mongoose.model("Reel", reelSchema);
