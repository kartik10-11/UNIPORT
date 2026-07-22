import TranscriptRequest from "../models/TranscriptRequest.js";

export const requestTranscript = async (req, res) => {
  try {
    const { type } = req.body;
    const request = await TranscriptRequest.create({ student: req.user._id, type });
    res.status(201).json(request);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getMyTranscriptRequests = async (req, res) => {
  try {
    const requests = await TranscriptRequest.find({ student: req.user._id }).sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllTranscriptRequests = async (req, res) => {
  try {
    const requests = await TranscriptRequest.find()
      .populate("student", "name email rollNumber")
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateTranscriptStatus = async (req, res) => {
  try {
    const { status, remarks } = req.body;
    const request = await TranscriptRequest.findByIdAndUpdate(
      req.params.id,
      { status, remarks },
      { new: true }
    );
    if (!request) return res.status(404).json({ message: "Request not found" });
    res.json(request);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
