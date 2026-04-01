const express = require("express");
const router = express.Router();
const controller = require("../controllers/medicineController");

router.get("/", controller.getAllMedicines);
router.post("/", controller.addMedicine);

router.get("/stock/:code", controller.checkStock);
router.get("/expired", controller.getExpired);
router.get("/low-stock", controller.getLowStock);

router.put("/:id", controller.updateMedicine);
router.delete("/:id", controller.deleteMedicine);

module.exports = router;
