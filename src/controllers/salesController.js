const Sale = require("../models/Sale");
const Medicine = require("../models/Medicine");

// Record Sale
exports.recordSale = async (req, res) => {
  try {
    const { medicineId, quantity } = req.body;

    // console.log(medicineId);
    // console.log(quantity);

    const medicine = await Medicine.findById(medicineId);

    // console.log(medicine);

    if (!medicine || medicine.quantity < Number(quantity)) {
      return res.status(400).json({ msg: "Not enough stock" });
    }

    medicine.quantity -= quantity;
    await medicine.save();

    const totalPrice = quantity * medicine.sellingPrice;

    const sale = new Sale({
      medicine: medicine._id,
      quantity,
      totalPrice,
    });

    await sale.save();

    res.json(sale);
  } catch (err) {
    // console.log(err);

    res.status(500).json({ error: err.message });
  }
};

// Revenue
exports.getRevenue = async (req, res) => {
  try {
    const sales = await Sale.find();

    const revenue = sales.reduce((sum, s) => sum + s.totalPrice, 0);

    res.json({ revenue });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
