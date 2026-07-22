import mongoose from "mongoose";

const roomTransferRequestSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    currentBlock: { type: mongoose.Schema.Types.ObjectId, ref: "HostelBlock" },
    currentRoom: { type: String, default: "" },
    requestedBlock: { type: mongoose.Schema.Types.ObjectId, ref: "HostelBlock", required: true },
    requestedSharingType: { type: Number, required: true },
    reason: { type: String, required: true },
    status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
  },
  { timestamps: true }
);

export default mongoose.model("RoomTransferRequest", roomTransferRequestSchema);
