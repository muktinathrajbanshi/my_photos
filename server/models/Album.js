import { model, Schema } from "mongoose";

const mediaSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    photos: [{ type: Schema.Types.ObjectId, ref: "Media" }],
  },
  { timestamps: true },
);

mediaSchema.index({ objects: 1 });

export const Media = model("Media", mediaSchema);
