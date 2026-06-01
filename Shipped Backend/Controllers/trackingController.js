const Tracking = require("../models/Tracking");

// Update Tracking
exports.updateTracking = async (
  req,
  res
) => {
  try {
    const {
      orderId,
      latitude,
      longitude,
      status,
    } = req.body;

    const tracking =
      await Tracking.create({
        order: orderId,
        latitude,
        longitude,
        status,
      });

    res.status(201).json({
      success: true,
      tracking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Tracking
exports.getTracking = async (
  req,
  res
) => {
  try {
    const tracking =
      await Tracking.find({
        order: req.params.orderId,
      }).sort({
        createdAt: -1,
      });

    res.status(200).json({
      success: true,
      tracking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Latest Tracking
exports.latestTracking = async (
  req,
  res
) => {
  try {
    const tracking =
      await Tracking.findOne({
        order: req.params.orderId,
      }).sort({
        createdAt: -1,
      });

    res.status(200).json({
      success: true,
      tracking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};