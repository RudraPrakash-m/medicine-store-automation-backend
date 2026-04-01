const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema({
  code: { type: String, unique: true },
  name: String,
  batchNumber: String,
  expiryDate: Date,
  quantity: Number,
  threshold: Number,
  vendor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Vendor",
  },
  purchasePrice: Number,
  sellingPrice: Number,
});

module.exports = mongoose.model("Medicine", medicineSchema);