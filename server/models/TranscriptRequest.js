import mongoose from "mongoose";

const transcriptRequestSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["transcript", "bonafide", "migration"], required: true },
    status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
    remarks: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("TranscriptRequest", transcriptRequestSchema);
