const express = require("express");

const router = express.Router();

const protect =
  require("../middleware/authMiddleware");

const roleMiddleware =
  require("../middleware/roleMiddleware");

const {
  getAllUsers,
  getAllOrders,
  getAllDrivers,
  dashboardStats,
} = require("../controllers/adminController");

router.get(
  "/users",
  protect,
  roleMiddleware("admin"),
  getAllUsers
);

router.get(
  "/orders",
  protect,
  roleMiddleware("admin"),
  getAllOrders
);

router.get(
  "/drivers",
  protect,
  roleMiddleware("admin"),
  getAllDrivers
);

router.get(
  "/dashboard",
  protect,
  roleMiddleware("admin"),
  dashboardStats
);

module.exports = router;