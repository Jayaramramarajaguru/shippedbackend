const User = require("../models/User");
const Order = require("../models/Order");
const Driver = require("../models/Driver");
const Vehicle = require("../models/Vehicle");

exports.getDashboardStats =
async (req, res) => {
  try {
    const totalUsers =
      await User.countDocuments();

    const totalOrders =
      await Order.countDocuments();

    const totalDrivers =
      await Driver.countDocuments();

    const totalVehicles =
      await Vehicle.countDocuments();

    const deliveredOrders =
      await Order.countDocuments({
        status: "delivered",
      });

    const pendingOrders =
      await Order.countDocuments({
        status: "pending",
      });

    const revenueOrders =
      await Order.find({
        status: "delivered",
      });

    const totalRevenue =
      revenueOrders.reduce(
        (sum, order) =>
          sum + order.fare,
        0
      );

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalOrders,
        totalDrivers,
        totalVehicles,
        deliveredOrders,
        pendingOrders,
        totalRevenue,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.recentOrders =
async (req, res) => {
  try {
    const orders = await Order.find()
      .sort({
        createdAt: -1,
      })
      .limit(10)
      .populate("user")
      .populate("driver");

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.orderAnalytics =
async (req, res) => {
  try {
    const analytics =
      await Order.aggregate([
        {
          $group: {
            _id: "$status",
            count: {
              $sum: 1,
            },
          },
        },
      ]);

    res.status(200).json({
      success: true,
      analytics,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};