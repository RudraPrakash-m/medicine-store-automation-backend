const mongoose = require("mongoose");

const saleSchema = new mongoose.Schema({
  medicine: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Medicine",
  },
  quantity: Number,
  totalPrice: Number,
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Sale", saleSchema);