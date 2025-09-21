const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

// In-memory label storage (can be replaced with DB)
let labels = [];

// Get all labels
app.get("/labels", (req, res) => {
  res.json(labels);
});

// Add a new label
app.post("/labels", (req, res) => {
  const label = req.body;
  labels.push(label);
  res.json({ success: true });
});

// Optionally serve list of images
app.get("/images", (req, res) => {
  res.json([
    { name: "Mars", url: "/mars.jpg" },
    { name: "Earth", url: "/earth.jpg" },
  ]);
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
