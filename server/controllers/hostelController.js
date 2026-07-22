import Hostel from "../models/Hostel.js";
import HostelBlock from "../models/HostelBlock.js";

export const getHostels = async (req, res) => {
  try {
    const hostels = await Hostel.find().sort({ campus: 1 });
    const blocks = await HostelBlock.find().populate("hostel", "name campus");

    const withBlocks = hostels.map((h) => ({
      ...h.toObject(),
      blocks: blocks.filter((b) => b.hostel._id.toString() === h._id.toString()),
    }));

    res.json(withBlocks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getBlocks = async (req, res) => {
  try {
    const blocks = await HostelBlock.find().populate("hostel", "name campus");
    res.json(blocks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
