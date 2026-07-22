import Submission from "../models/Submission.js";

export const submitAssignment = async (req, res) => {
  try {
    const { assignmentId, content } = req.body;
    const existing = await Submission.findOne({ assignment: assignmentId, student: req.user._id });
    if (existing) {
      return res.status(400).json({ message: "You already submitted this assignment" });
    }
    const submission = await Submission.create({
      assignment: assignmentId,
      student: req.user._id,
      content,
    });
    res.status(201).json(submission);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getMySubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find({ student: req.user._id }).populate({
      path: "assignment",
      populate: { path: "course", select: "code name" },
    });
    res.json(submissions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getSubmissionsForAssignment = async (req, res) => {
  try {
    const submissions = await Submission.find({ assignment: req.params.assignmentId }).populate(
      "student",
      "name rollNumber email"
    );
    res.json(submissions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const gradeSubmission = async (req, res) => {
  try {
    const { grade, feedback } = req.body;
    const submission = await Submission.findByIdAndUpdate(
      req.params.id,
      { grade, feedback },
      { new: true }
    );
    if (!submission) return res.status(404).json({ message: "Submission not found" });
    res.json(submission);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
