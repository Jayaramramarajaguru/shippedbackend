const Enterprise = require("../models/Enterprise");
const Order = require("../models/Order");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");

// Register Enterprise
exports.registerEnterprise = async (req, res) => {
  try {
    const {
      companyName,
      email,
      phone,
      password,
      gstNumber,
    } = req.body;

    const exists = await Enterprise.findOne({ email });

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Enterprise already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    const enterprise = await Enterprise.create({
      companyName,
      email,
      phone,
      gstNumber,
      password: hashedPassword,
    });

    res.status(201).json({
      success: true,
      enterprise,
      token: generateToken(enterprise._id),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Login Enterprise
exports.loginEnterprise = async (req, res) => {
  try {
    const { email, password } = req.body;

    const enterprise =
      await Enterprise.findOne({ email });

    if (!enterprise) {
      return res.status(404).json({
        success: false,
        message: "Enterprise not found",
      });
    }

    const match = await bcrypt.compare(
      password,
      enterprise.password
    );

    if (!match) {
      return res.status(401).json({
        success: false,
        message: "Invalid Credentials",
      });
    }

    res.status(200).json({
      success: true,
      token: generateToken(enterprise._id),
      enterprise,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Create Bulk Order
exports.bulkOrder = async (req, res) => {
  try {
    const orders = await Order.insertMany(
      req.body.orders
    );

    res.status(201).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Enterprise Orders
exports.getEnterpriseOrders = async (
  req,
  res
) => {
  try {
    const orders = await Order.find({
      enterprise: req.user._id,
    });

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