import mongoose from "mongoose";

const MemeSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    title: { type: String, required: true, trim: true },
    imageUrl: { type: String, required: true },
    caption: { type: String, default: "" },
    tags: { type: [String], default: [] },
    source: { type: String, default: "" },
  },
  {
    timestamps: true,
    versionKey: false, // hides "__v" field
  }
);

export const MemeModel = mongoose.models.Meme || mongoose.model("Meme", MemeSchema);
