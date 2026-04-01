const express = require("express");
const router = express.Router();
const controller = require("../controllers/vendorController");

router.get("/", controller.getAllVendors);
router.post("/", controller.addVendor);
router.get("/:id", controller.getVendor);
router.delete("/:id", controller.deleteVendor);

module.exports = router;    