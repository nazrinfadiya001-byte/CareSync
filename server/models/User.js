const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    phone: {
      type: String,
      required: true
    },

    password: {
      type: String,
      required: true,
      minlength: 6
    },

    role: {
      type: String,
      enum: ["patient", "doctor"],
      default: "doctor"
    },

    selectedPlan: {
      type: String,
      enum: ["Basic", "Professional", "Premium"],
      default: "Basic"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("User", userSchema);