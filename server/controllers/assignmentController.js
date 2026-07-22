import Assignment from "../models/Assignment.js";
import Enrollment from "../models/Enrollment.js";

export const createAssignment = async (req, res) => {
  try {
    const { course, title, description, deadline } = req.body;
    const assignment = await Assignment.create({ course, title, description, deadline });
    res.status(201).json(assignment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getCourseAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find({ course: req.params.courseId }).sort({ deadline: 1 });
    res.json(assignments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getMyAssignments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user._id, status: "enrolled" });
    const courseIds = enrollments.map((e) => e.course);
    const assignments = await Assignment.find({ course: { $in: courseIds } })
      .populate("course", "code name")
      .sort({ deadline: 1 });
    res.json(assignments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
