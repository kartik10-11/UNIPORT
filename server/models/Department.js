import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true, trim: true }, // UIT, UID, KSD, UIM, UWSL
    fullName: { type: String, required: true },
    description: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("Department", departmentSchema);
