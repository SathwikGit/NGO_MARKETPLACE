const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },

    role: {
      type: String,
      enum: ["USER", "NGO", "ADMIN"],
      default: "USER",
    },

    // Common Profile Fields
    age: Number,
    profession: String,
    location: String,

    // USER-specific
    totalDonations: { type: Number, default: 0 },
    activityScore: { type: Number, default: 0 },

    // NGO-specific
    organizationType: String,
    missionStatement: String,
    totalRequests: { type: Number, default: 0 },
  },
  { timestamps: true },
);

module.exports = mongoose.model("User", userSchema);
