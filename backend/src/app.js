const express = require("express");
const cors = require("cors");
const aiRoutes = require("./routes/ai.routes");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// ✅ AI routes (TOP LEVEL — correct place)
app.use("/ai", aiRoutes);

// test route
app.get("/", (req, res) => {
  res.send("Backend is running");
});

module.exports = app;
