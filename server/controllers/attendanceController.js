import Attendance from "../models/Attendance.js";

export const markAttendance = async (req, res) => {
  try {
    const { student, course, date, status } = req.body;
    const record = await Attendance.create({ student, course, date, status });
    res.status(201).json(record);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getMyAttendance = async (req, res) => {
  try {
    const records = await Attendance.find({ student: req.user._id }).populate("course", "code name");
    const total = records.length;
    const present = records.filter((r) => r.status === "present").length;
    const percentage = total ? ((present / total) * 100).toFixed(1) : "0.0";
    res.json({ records, summary: { total, present, percentage } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getCourseAttendance = async (req, res) => {
  try {
    const records = await Attendance.find({ course: req.params.courseId }).populate("student", "name rollNumber");
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
