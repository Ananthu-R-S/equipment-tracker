const express = require("express");
const router = express.Router();

const {
  getEquipment,
  getEquipmentById,
  addEquipment,
  updateEquipment,
  deleteEquipment
} = require("../controllers/equipmentController");

const authMiddleware = require("../middleware/authMiddleware");

router.use(authMiddleware);
router.get("/", getEquipment);
router.get("/:id", getEquipmentById);
router.post("/", addEquipment);
router.put("/:id", updateEquipment);
router.delete("/:id", deleteEquipment);

module.exports = router;