import MessSubscription from "../models/MessSubscription.js";

export const setMessSubscription = async (req, res) => {
  try {
    const { month, plan } = req.body;
    const subscription = await MessSubscription.findOneAndUpdate(
      { student: req.user._id, month },
      { plan },
      { new: true, upsert: true }
    );
    res.status(201).json(subscription);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getMyMessSubscriptions = async (req, res) => {
  try {
    const subs = await MessSubscription.find({ student: req.user._id }).sort({ month: -1 });
    res.json(subs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllMessSubscriptions = async (req, res) => {
  try {
    const subs = await MessSubscription.find().populate("student", "name roomNumber").sort({ month: -1 });
    res.json(subs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
