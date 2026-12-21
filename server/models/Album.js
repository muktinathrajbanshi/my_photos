import { model, Schema } from "mongoose";

const mediaSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
  },
  { timestamps: true },
);

mediaSchema.index({ objects: 1 });

export const Media = model("Media", mediaSchema);
