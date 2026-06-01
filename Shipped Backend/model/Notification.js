const mongoose = require("mongoose");

const notificationSchema =
  new mongoose.Schema(
    {
      user: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "User",
      },

      enterprise: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "Enterprise",
      },

      order: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "Order",
      },

      title: {
        type: String,
        required: true,
      },

      message: {
        type: String,
        required: true,
      },

      type: {
        type: String,
        enum: [
          "order_created",
          "order_assigned",
          "order_pickedup",
          "order_intransit",
          "order_delivered",
          "order_cancelled",
          "payment",
          "system",
        ],
        default: "system",
      },

      isRead: {
        type: Boolean,
        default: false,
      },
    },
    {
      timestamps: true,
    }
  );

module.exports = mongoose.model(
  "Notification",
  notificationSchema
);