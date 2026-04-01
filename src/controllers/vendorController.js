const Vendor = require("../models/Vendor");

exports.addVendor = async (req, res) => {
  try {
    const { name, address } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        error: "Vendor name is required",
      });
    }

    // 🔥 Normalize name (IMPORTANT)
    const normalizedName = name.trim().toLowerCase();

    // 🔥 Check duplicate manually
    const existingVendor = await Vendor.findOne({
      name: normalizedName,
    });

    if (existingVendor) {
      return res.status(400).json({
        error: "Vendor already exists",
      });
    }

    const vendor = new Vendor({
      name: normalizedName,
      address,
    });

    await vendor.save();

    res.status(201).json(vendor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getVendor = async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.params.id);
    res.json(vendor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllVendors = async (req, res) => {
  try {
    const vendors = await Vendor.find();
    res.json(vendors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteVendor = async (req, res) => {
  try {
    console.log(req.params.id);

    const vendor = await Vendor.findByIdAndDelete(req.params.id);

    if (!vendor) {
      return res.status(404).json({ error: "Vendor not found" });
    }

    res.json({ message: "Vendor deleted successfully" });
  } catch (err) {
    console.log(err);

    res.status(500).json({ error: err.message });
  }
};
