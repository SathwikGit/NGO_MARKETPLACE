const express = require("express");
const router = express.Router();
const Donation = require("../models/Donation");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, async (req, res) => {
  try {
    const { ngoId, amount } = req.body;

    const donation = await Donation.create({
      userId: req.user._id,
      ngoId,
      amount,
    });

    // Increase NGO total donations
    await User.findByIdAndUpdate(ngoId, {
      $inc: { totalDonations: amount },
    });

    // Increase user donation count
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { totalDonations: amount },
    });

    res.json({ message: "Donation successful", donation });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/my", authMiddleware, async (req, res) => {
  try {
    const donations = await Donation.find({
      userId: req.user._id,
    }).populate("ngoId");

    res.json(donations);
  } catch (err) {
    console.error("ACTUAL ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
