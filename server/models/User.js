import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    role: {
      type: String,
      enum: ["student", "faculty", "admin"],
      default: "student",
    },
    gender: {
      type: String,
      enum: ["male", "female"],
    },
    department: { type: mongoose.Schema.Types.ObjectId, ref: "Department" },
    // student-only fields
    rollNumber: { type: String },
    hostelBlock: { type: mongoose.Schema.Types.ObjectId, ref: "HostelBlock" },
    roomNumber: { type: String },
    sharingType: { type: Number },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
