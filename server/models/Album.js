import { model, Schema } from "mongoose";

const mediaSchema = new Schema({}, { timestamps: true });

mediaSchema.index({ objects: 1 });

export const Media = model("Media", mediaSchema);
