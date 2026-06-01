const express = require("express");

const router = express.Router();

const protect =
  require("../middleware/authMiddleware");

const roleMiddleware =
  require("../middleware/roleMiddleware");

const {
  createDriver,
  getDrivers,
  updateDriver,
  deleteDriver,
} = require("../controllers/driverController");

router.get(
  "/",
  protect,
  getDrivers
);

router.post(
  "/",
  protect,
  roleMiddleware("admin"),
  createDriver
);

router.put(
  "/:id",
  protect,
  roleMiddleware("admin"),
  updateDriver
);

router.delete(
  "/:id",
  protect,
  roleMiddleware("admin"),
  deleteDriver
);

module.exports = router;