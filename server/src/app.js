
const express = require("express");
const healthRoutes = require("./routes/health.routes");
const authRoutes = require("./routes/auth.routes");


const app = express();

// Middleware
app.use(express.json());

app.use("/api/v1", healthRoutes);
app.use("/api/v1/auth", authRoutes);


// Test Route
app.get("/", (req, res) => {
    res.send("🚀 Welcome to Teammate API");
});

module.exports = app;