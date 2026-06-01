const express = require("express");

const router = express.Router();

const protect =
  require("../middleware/authMiddleware");

const roleMiddleware =
  require("../middleware/roleMiddleware");

const {
  createVehicle,
  getVehicles,
  getVehicle,
  updateVehicle,
  deleteVehicle,
} = require("../controllers/vehicleController");

router.get("/", getVehicles);

router.get("/:id", getVehicle);

router.post(
  "/",
  protect,
  roleMiddleware("admin"),
  createVehicle
);

router.put(
  "/:id",
  protect,
  roleMiddleware("admin"),
  updateVehicle
);

router.delete(
  "/:id",
  protect,
  roleMiddleware("admin"),
  deleteVehicle
);

module.exports = router;