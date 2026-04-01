const Medicine = require("../models/Medicine");
const generateCode = require("../utils/generateCode");

// Add Medicine
exports.addMedicine = async (req, res) => {
  try {
    const code = generateCode();

    console.log(req.body);

    const medicine = new Medicine({ ...req.body, code });
    await medicine.save();

    // console.log(medicine);

    res.json({ message: "Medicine added", medicine });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
};

// Check Stock
exports.checkStock = async (req, res) => {
  try {
    const medicine = await Medicine.findOne({ code: req.params.code });

    if (!medicine) return res.status(404).json({ msg: "Not found" });

    res.json({
      quantity: medicine.quantity,
      belowThreshold: medicine.quantity < medicine.threshold,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Expired Medicines
exports.getExpired = async (req, res) => {
  try {
    const today = new Date();

    const expired = await Medicine.find({
      expiryDate: { $lt: today },
    });

    res.json(expired);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Low Stock (Order List)
exports.getLowStock = async (req, res) => {
  try {
    const medicines = await Medicine.find({
      $expr: { $lt: ["$quantity", "$threshold"] },
    });

    res.json(medicines);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllMedicines = async (req, res) => {
  try {
    const medicines = await Medicine.find().populate("vendor");
    // console.log(medicines);

    res.json(medicines);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addMedicine = async (req, res) => {
  try {
    const code = generateCode();

    const {
      name,
      batchNumber,
      expiryDate,
      quantity,
      threshold,
      vendor,
      purchasePrice,
      sellingPrice,
    } = req.body;

    // 🔥 Duplicate check
    const existing = await Medicine.findOne({
      name,
      batchNumber,
    });

    if (existing) {
      return res.status(400).json({
        msg: "Medicine with same name and batch already exists",
      });
    }

    const medicine = new Medicine({
      name,
      batchNumber,
      expiryDate,
      quantity,
      threshold,
      vendor: vendor || null,
      purchasePrice,
      sellingPrice,
      code,
    });

    await medicine.save();

    res.json({ message: "Medicine added", medicine });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
};

exports.updateMedicine = async (req, res) => {
  try {
    const { id } = req.params;

    // console.log(id);

    const updated = await Medicine.findByIdAndUpdate(
      id,
      { ...req.body },
      { new: true },
    );

    if (!updated) {
      return res.status(404).json({ msg: "Medicine not found" });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteMedicine = async (req, res) => {
  try {
    const { id } = req.params;

    await Medicine.findByIdAndDelete(id);

    res.json({ msg: "Medicine deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
