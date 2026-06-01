const express = require("express");

const router = express.Router();

const protect =
  require("../middleware/authMiddleware");

const {
  addToCart,
  getCart,
  updateCart,
  removeCart,
  clearCart,
} = require("../controllers/cartController");

router.post(
  "/add",
  protect,
  addToCart
);

router.get(
  "/",
  protect,
  getCart
);

router.put(
  "/update/:itemId",
  protect,
  updateCart
);

router.delete(
  "/remove/:itemId",
  protect,
  removeCart
);

router.delete(
  "/clear",
  protect,
  clearCart
);

module.exports = router;