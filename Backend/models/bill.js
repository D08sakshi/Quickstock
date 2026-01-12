const mongoose = require("mongoose");

const billSchema = new mongoose.Schema({
  customerName: String,
  items: [
    {
      productName: String,
      price: Number,
      quantity: Number,
      total: Number
    }
  ],
  grandTotal: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Bill", billSchema);
