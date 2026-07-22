import Enrollment from "../models/Enrollment.js";

export const enrollInCourse = async (req, res) => {
  try {
    const { courseId } = req.body;
    const existing = await Enrollment.findOne({ student: req.user._id, course: courseId });
    if (existing) {
      return res.status(400).json({ message: "Already enrolled (or previously enrolled) in this course" });
    }
    const enrollment = await Enrollment.create({ student: req.user._id, course: courseId });
    res.status(201).json(enrollment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getMyEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user._id, status: "enrolled" }).populate("course");
    res.json(enrollments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getCourseRoster = async (req, res) => {
  try {
    const roster = await Enrollment.find({ course: req.params.courseId, status: "enrolled" }).populate(
      "student",
      "name email rollNumber"
    );
    res.json(roster);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const dropCourse = async (req, res) => {
  try {
    const enrollment = await Enrollment.findOneAndUpdate(
      { _id: req.params.id, student: req.user._id },
      { status: "dropped" },
      { new: true }
    );
    if (!enrollment) return res.status(404).json({ message: "Enrollment not found" });
    res.json(enrollment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
