const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

  orderId:String,

  user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },

  vehicle:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Vehicle"
  },

  pickupAddress:String,

  dropAddress:String,

  distance:Number,

  fare:Number,

  driver:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Driver"
  },

  status:{
    type:String,
    enum:[
      "pending",
      "accepted",
      "pickedup",
      "intransit",
      "delivered",
      "cancelled"
    ],
    default:"pending"
  }

},
{timestamps:true});

module.exports = mongoose.model("Order",orderSchema);