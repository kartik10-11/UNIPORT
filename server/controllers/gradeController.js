import Grade from "../models/Grade.js";

export const addGrade = async (req, res) => {
  try {
    const { student, course, marks, term } = req.body;
    const grade = await Grade.create({ student, course, marks, term, uploadedBy: req.user._id });
    res.status(201).json(grade);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getMyGrades = async (req, res) => {
  try {
    const grades = await Grade.find({ student: req.user._id }).populate("course", "code name");
    res.json(grades);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getCourseGrades = async (req, res) => {
  try {
    const grades = await Grade.find({ course: req.params.courseId }).populate("student", "name rollNumber");
    res.json(grades);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
