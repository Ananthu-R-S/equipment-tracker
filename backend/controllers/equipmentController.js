const Equipment = require("../models/Equipment");

// GET all equipment
const getEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.find().sort({ createdAt: -1 });

    res.status(200).json(equipment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET equipment by ID
const getEquipmentById = async (req, res) => {
  try {
    const equipment = await Equipment.findById(req.params.id);

    if (!equipment) {
      return res.status(404).json({ message: "Equipment not found" });
    }

    res.status(200).json(equipment);
  } catch (error) {
    res.status(400).json({ message: "Invalid equipment ID" });
  }
};

// ADD equipment
const addEquipment = async (req, res) => {
  try {
    const { name, type, status } = req.body;

    if (!name || !type) {
      return res.status(400).json({
        message: "Name and type are required"
      });
    }

    const equipment = await Equipment.create({
      name,
      type,
      status
    });

    req.app.get("io").emit("equipment:created", equipment);

    res.status(201).json({
      message: "Equipment added successfully",
      equipment
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// UPDATE equipment
const updateEquipment = async (req, res) => {
  try {
    const { name, type, status } = req.body;

    const equipment = await Equipment.findByIdAndUpdate(
      req.params.id,
      { name, type, status },
      { new: true, runValidators: true }
    );

    if (!equipment) {
      return res.status(404).json({ message: "Equipment not found" });
    }

    req.app.get("io").emit("equipment:updated", equipment);

    res.status(200).json({
      message: "Equipment updated successfully",
      equipment
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE equipment
const deleteEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.findByIdAndDelete(req.params.id);

    if (!equipment) {
      return res.status(404).json({ message: "Equipment not found" });
    }

    req.app.get("io").emit("equipment:deleted", {
      id: equipment._id
    });

    res.status(200).json({
      message: "Equipment deleted successfully"
    });
  } catch (error) {
    res.status(400).json({ message: "Invalid equipment ID" });
  }
};

module.exports = {
  getEquipment,
  getEquipmentById,
  addEquipment,
  updateEquipment,
  deleteEquipment
};