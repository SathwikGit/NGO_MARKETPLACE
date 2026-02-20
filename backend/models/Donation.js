const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    ngoId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    amount: Number,
  },
  { timestamps: true },
);

module.exports = mongoose.model("Donation", donationSchema);
