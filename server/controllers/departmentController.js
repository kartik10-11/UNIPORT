import Department from "../models/Department.js";

export const getDepartments = async (req, res) => {
  try {
    const departments = await Department.find().sort({ code: 1 });
    res.json(departments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createDepartment = async (req, res) => {
  try {
    const { code, fullName, description } = req.body;
    const department = await Department.create({ code, fullName, description });
    res.status(201).json(department);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
