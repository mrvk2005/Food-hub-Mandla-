
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let orders = [];

app.get("/", (req, res) => {
  res.send("Food Hub Mandla API is running!");
});

app.get("/api/orders", (req, res) => {
  res.json(orders);
});

app.post("/api/orders", (req, res) => {
  const { customer, phone, address, items, total } = req.body;

  if (!customer || !phone || !address || !items || !total) {
    return res.status(400).json({
      success: false,
      message: "Please provide all order details"
    });
  }

  const order = {
    id: Date.now(),
    customer,
    phone,
    address,
    items,
    total,
    status: "New",
    createdAt: new Date().toISOString()
  };

  orders.unshift(order);

  res.status(201).json({
    success: true,
    message: "Order received",
    order
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Food Hub API running on port " + PORT);
});
