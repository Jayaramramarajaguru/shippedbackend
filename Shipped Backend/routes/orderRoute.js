const express = require("express");

const router = express.Router();

const protect =
  require("../middleware/authMiddleware");

const {
  createOrder,
  getOrders,
  getOrder,
  updateStatus,
  cancelOrder,
} = require("../controllers/orderController");

router.post(
  "/",
  protect,
  createOrder
);

router.get(
  "/",
  protect,
  getOrders
);

router.get(
  "/:id",
  protect,
  getOrder
);

router.put(
  "/status/:id",
  protect,
  updateStatus
);

router.put(
  "/cancel/:id",
  protect,
  cancelOrder
);

module.exports = router;