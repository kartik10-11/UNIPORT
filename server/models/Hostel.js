import mongoose from "mongoose";

const hostelSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true }, // e.g. "Main Campus Hostel", "United Homes"
    campus: {
      type: String,
      enum: ["main", "extended", "united-homes"],
      required: true,
    },
    description: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("Hostel", hostelSchema);
