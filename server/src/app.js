const express = require("express");

const app = express();

// Middleware
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
    res.send("🚀 Welcome to Teammate API");
});

module.exports = app;