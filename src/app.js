const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/medicines", require("./routes/medicineRoutes"));
app.use("/api/vendors", require("./routes/vendorRoutes"));
app.use("/api/sales", require("./routes/salesRoutes"));

module.exports = app;