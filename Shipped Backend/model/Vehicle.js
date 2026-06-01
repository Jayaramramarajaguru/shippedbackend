const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema({

  name:String,

  type:{
    type:String,
    enum:[
      "two_wheeler",
      "mini_truck",
      "heavy_truck"
    ]
  },

  capacity:Number,

  baseFare:Number,

  image:String

},{timestamps:true});

module.exports = mongoose.model("Vehicle",vehicleSchema);