const express = require("express");
const router = express.Router();
const controller = require("../controllers/salesController");

router.post("/", controller.recordSale);
router.get("/revenue", controller.getRevenue);

module.exports = router;