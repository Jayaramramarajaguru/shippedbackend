const mongoose = require("mongoose");

const driverSchema = new mongoose.Schema({

  name:String,

  phone:String,

  vehicleNumber:String,

  licenseNumber:String,

  currentLocation:{
    lat:Number,
    lng:Number
  },

  available:{
    type:Boolean,
    default:true
  }

},{timestamps:true});

module.exports = mongoose.model("Driver",driverSchema);