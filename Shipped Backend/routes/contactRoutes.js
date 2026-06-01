const express = require("express");

const router = express.Router();

const protect =
  require("../middleware/authMiddleware");

const roleMiddleware =
  require("../middleware/roleMiddleware");

const {
  createContact,
  getContacts,
  getContact,
  updateContactStatus,
  deleteContact,
} = require("../controllers/contactController");

// Public
router.post(
  "/",
  createContact
);

// Admin
router.get(
  "/",
  protect,
  roleMiddleware("admin"),
  getContacts
);

router.get(
  "/:id",
  protect,
  roleMiddleware("admin"),
  getContact
);

router.put(
  "/:id",
  protect,
  roleMiddleware("admin"),
  updateContactStatus
);

router.delete(
  "/:id",
  protect,
  roleMiddleware("admin"),
  deleteContact
);

module.exports = router;