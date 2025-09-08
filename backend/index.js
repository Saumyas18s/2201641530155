// backend/index.js
const express = require("express");
const cors = require("cors");
const path = require("path");
const fetch = require("node-fetch"); // make sure you installed: npm install node-fetch@2
require("dotenv").config(); // load environment variables from .env

const logger = require(path.join(__dirname, "..", "logging", "logger"));

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());           // allow cross-origin requests
app.use(logger);           // custom logging middleware
app.use(express.json());   // parse JSON request bodies

// Health route
app.get("/", (req, res) => {
  res.json({ message: "Backend API running ✅" });
});

// Test route
app.post("/data", (req, res) => {
  res.json({ message: "Data received ✅", body: req.body });
});

// 🔹 Shorten URL route
app.post("/shorten", async (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: "Missing 'url' in request body" });
  }

  try {
    const response = await fetch("https://api.tinyurl.com/create", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.TINYURL_API_KEY}`, // from .env file
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        url,
        domain: "tinyurl.com",
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: "TinyURL API error",
        details: data.errors || data,
      });
    }

    res.json(data);
  } catch (err) {
    console.error("Error contacting TinyURL:", err);
    res.status(500).json({ error: "Failed to shorten URL", details: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
