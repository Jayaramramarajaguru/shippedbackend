const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({

 user:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"User"
 },

 items:[
  {
    vehicle:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"Vehicle"
    },

    quantity:{
      type:Number,
      default:1
    }
  }
 ]

},{timestamps:true});

module.exports = mongoose.model("Cart",cartSchema);