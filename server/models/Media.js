import { model, Schema } from "mongoose";

const mediaSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
  },
  { timestamps: true },
);

export const User = model("User", userSchema);
