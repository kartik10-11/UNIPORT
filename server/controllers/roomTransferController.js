import RoomTransferRequest from "../models/RoomTransferRequest.js";

export const requestRoomTransfer = async (req, res) => {
  try {
    const { requestedBlock, requestedSharingType, reason } = req.body;
    const request = await RoomTransferRequest.create({
      student: req.user._id,
      currentBlock: req.user.hostelBlock || null,
      currentRoom: req.user.roomNumber || "",
      requestedBlock,
      requestedSharingType,
      reason,
    });
    res.status(201).json(request);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getMyRoomTransfers = async (req, res) => {
  try {
    const requests = await RoomTransferRequest.find({ student: req.user._id })
      .populate("currentBlock", "blockName")
      .populate("requestedBlock", "blockName")
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllRoomTransfers = async (req, res) => {
  try {
    const requests = await RoomTransferRequest.find()
      .populate("student", "name email roomNumber")
      .populate("currentBlock", "blockName")
      .populate("requestedBlock", "blockName")
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateRoomTransferStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const request = await RoomTransferRequest.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!request) return res.status(404).json({ message: "Request not found" });

    // If approved, actually move the student to the new block/room
    if (status === "approved") {
      const User = (await import("../models/User.js")).default;
      await User.findByIdAndUpdate(request.student, {
        hostelBlock: request.requestedBlock,
        sharingType: request.requestedSharingType,
      });
    }

    res.json(request);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
