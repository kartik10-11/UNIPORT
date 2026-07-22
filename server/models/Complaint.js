import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    category: { type: String, enum: ["infrastructure", "gym", "sports", "mess", "other"], required: true },
    description: { type: String, required: true },
    status: { type: String, enum: ["open", "resolved"], default: "open" },
    resolutionNote: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("Complaint", complaintSchema);
