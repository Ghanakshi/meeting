const express = require("express");
const axios = require("axios");

const router = express.Router();

router.post("/analyze", async (req, res) => {
  try {
    const aiResponse = await axios.post(
      "http://localhost:8000/analyze",
      req.body
    );

    res.json(aiResponse.data);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({
      message: "AI service not responding"
    });
  }
});

module.exports = router;
