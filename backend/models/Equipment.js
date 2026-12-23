const mongoose = require("mongoose");

const equipmentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Equipment name is required"],
      trim: true
    },
    type: {
      type: String,
      required: [true, "Equipment type is required"],
      trim: true
    },
    status: {
      type: String,
      enum: ["Available", "In Use", "Maintenance"],
      default: "Available"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Equipment", equipmentSchema); 