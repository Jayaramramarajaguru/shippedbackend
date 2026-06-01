const Order = require("../models/Order");
const Driver = require("../models/Driver");
const Vehicle = require("../models/Vehicle");

const orderIdGenerator =
require("../utils/orderIdGenerator");

const calculateFare =
require("../utils/calculateFare");

// Create Order
exports.createOrder = async (req, res) => {
  try {
    const {
      vehicle,
      pickupAddress,
      dropAddress,
      distance,
    } = req.body;

    const vehicleData =
      await Vehicle.findById(vehicle);

    if (!vehicleData) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found",
      });
    }

    const fare = calculateFare(
      vehicleData.baseFare,
      distance
    );

    const availableDriver =
      await Driver.findOne({
        available: true,
      });

    const order = await Order.create({
      orderId: orderIdGenerator(),
      user: req.user._id,
      vehicle,
      pickupAddress,
      dropAddress,
      distance,
      fare,
      driver: availableDriver?._id,
    });

    res.status(201).json({
      success: true,
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get My Orders
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id,
    })
      .populate("vehicle")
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

// Get Single Order
exports.getOrder = async (req, res) => {
  try {
    const order = await Order.findById(
      req.params.id
    )
      .populate("vehicle")
      .populate("driver")
      .populate("user");

    res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Status
exports.updateStatus = async (req, res) => {
  try {
    const order =
      await Order.findByIdAndUpdate(
        req.params.id,
        {
          status: req.body.status,
        },
        {
          new: true,
        }
      );

    res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Cancel Order
exports.cancelOrder = async (req, res) => {
  try {
    const order =
      await Order.findByIdAndUpdate(
        req.params.id,
        {
          status: "cancelled",
        },
        {
          new: true,
        }
      );

    res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};