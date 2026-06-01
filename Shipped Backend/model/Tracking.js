const mongoose = require("mongoose");

const trackingSchema = new mongoose.Schema({

  order:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Order"
  },

  latitude:Number,

  longitude:Number,

  status:String

},{timestamps:true});

module.exports = mongoose.model("Tracking",trackingSchema);