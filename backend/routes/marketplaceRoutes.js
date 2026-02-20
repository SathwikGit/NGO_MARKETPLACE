const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Item = require("../models/Item");

router.get("/", async (req, res) => {
  try {
    const users = await User.find().select("-password");

    const usersWithItems = await Promise.all(
      users.map(async (user) => {
        const items = await Item.find({
          userId: user._id,
          status: "AVAILABLE",
        });

        return {
          ...user.toObject(),
          items,
        };
      }),
    );

    // NGOs first, then USERS
    usersWithItems.sort((a, b) => {
      if (a.role === "NGO" && b.role !== "NGO") return -1;
      if (a.role !== "NGO" && b.role === "NGO") return 1;
      return 0;
    });

    res.json(usersWithItems);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
