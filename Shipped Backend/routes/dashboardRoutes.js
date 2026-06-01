const express = require("express");

const router = express.Router();

const protect =
  require("../middleware/authMiddleware");

const roleMiddleware =
  require("../middleware/roleMiddleware");

const {
  getDashboardStats,
  recentOrders,
  orderAnalytics,
} = require("../controllers/dashboardController");

router.get(
  "/stats",
  protect,
  roleMiddleware("admin"),
  getDashboardStats
);

router.get(
  "/recent-orders",
  protect,
  roleMiddleware("admin"),
  recentOrders
);

router.get(
  "/analytics",
  protect,
  roleMiddleware("admin"),
  orderAnalytics
);

module.exports = router;