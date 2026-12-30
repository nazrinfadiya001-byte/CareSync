const User = require("../models/User");
const bcrypt = require("bcryptjs");

// REGISTER USER
exports.registerUser = async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      password,
      confirmPassword,
      selectedPlan
    } = req.body;

    // Required field validation
    if (
      !fullName ||
      !email ||
      !phone ||
      !password ||
      !confirmPassword
    ) {
      return res.status(400).json({
        message: "Please fill in all required fields"
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Please enter a valid email address"
      });
    }

    // Phone validation
    if (!/^[0-9]{10}$/.test(phone)) {
      return res.status(400).json({
        message: "Please enter a valid 10-digit phone number"
      });
    }

    // Password validation
    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must contain at least 6 characters"
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        message: "Passwords do not match"
      });
    }

    // Check existing user
    const existingUser = await User.findOne({
      email: email.toLowerCase()
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email is already registered"
      });
    }

    // Validate subscription plan
    const allowedPlans = ["Basic", "Professional", "Premium"];
    const plan = selectedPlan || "Basic";

    if (!allowedPlans.includes(plan)) {
      return res.status(400).json({
        message: "Invalid subscription plan"
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = await User.create({
      fullName,
      email: email.toLowerCase(),
      phone,
      password: hashedPassword,
      selectedPlan,
    });

    return res.status(201).json({
      message: "Registration successful",
      user: {
        id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
        phone: newUser.phone,
        selectedPlan: newUser.selectedPlan
      }
    });

  } catch (error) {
    console.error("Registration Error:", error);

    return res.status(500).json({
      message: "Server error during registration"
    });
  }
};