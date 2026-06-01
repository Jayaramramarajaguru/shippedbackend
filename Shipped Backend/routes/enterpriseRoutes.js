const express = require("express");

const router = express.Router();

const protect =
  require("../middleware/authMiddleware");

const {
  registerEnterprise,
  loginEnterprise,
  bulkOrder,
  getEnterpriseOrders,
} = require("../controllers/enterpriseController");

router.post(
  "/register",
  registerEnterprise
);

router.post(
  "/login",
  loginEnterprise
);

router.post(
  "/bulk-order",
  protect,
  bulkOrder
);

router.get(
  "/orders",
  protect,
  getEnterpriseOrders
);

module.exports = router;