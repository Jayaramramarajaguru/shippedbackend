const express = require("express");

const router = express.Router();

const protect =
  require("../middleware/authMiddleware");

const {
  updateTracking,
  getTracking,
  latestTracking,
} = require("../controllers/trackingController");

router.post(
  "/update",
  protect,
  updateTracking
);

router.get(
  "/:orderId",
  protect,
  getTracking
);

router.get(
  "/latest/:orderId",
  protect,
  latestTracking
);

module.exports = router;