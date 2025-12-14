const express = require("express");

const app = express();

app.use(express.json());

app.post("/api/auth/register", (req, res) => {
  const { email } = req.body;

  res.status(201).json({
    message: `User ${email} registered successfully`
  });
});

app.post("/api/auth/login", (req, res) => {
  res.json({
    token: "demo-token"
  });
});

app.get("/api/sweets", (req, res) => {
  res.json([
    {
      id: 1,
      name: "Gulab Jamun",
      category: "Indian",
      price: 15,
      quantity: 10
    }
  ]);
});

module.exports = app;
