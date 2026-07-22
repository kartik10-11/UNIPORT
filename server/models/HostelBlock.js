import mongoose from "mongoose";

const hostelBlockSchema = new mongoose.Schema(
  {
    hostel: { type: mongoose.Schema.Types.ObjectId, ref: "Hostel", required: true },
    blockName: { type: String, required: true }, // e.g. "E Block", "Girls Block"
    allowedGender: {
      type: String,
      enum: ["male", "female", "mixed"],
      required: true,
    },
    sharingOptions: {
      type: [Number], // e.g. [2, 3, 6] or [4]
      required: true,
    },
  },
  { timestamps: true }
);

hostelBlockSchema.index({ hostel: 1, blockName: 1 }, { unique: true });

export default mongoose.model("HostelBlock", hostelBlockSchema);
