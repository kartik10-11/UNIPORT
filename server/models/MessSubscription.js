import mongoose from "mongoose";

const messSubscriptionSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    month: { type: String, required: true }, // e.g. "2026-07"
    plan: { type: String, enum: ["veg", "non-veg", "jain", "none"], required: true },
  },
  { timestamps: true }
);

messSubscriptionSchema.index({ student: 1, month: 1 }, { unique: true });

export default mongoose.model("MessSubscription", messSubscriptionSchema);
