import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import UserModel from "../models/user.model.js";

export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        msg: "All fields are required",
        error: true,
        success: false,
      });
    }

    // Password strength validation
    const passwordRegex =
      /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/;

    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        msg: "Password must be at least 8 characters long and contain 1 number and 1 special character",
        error: true,
        success: false,
      });
    }

    // DUPLICATE CHECK
    const existingUser = await UserModel.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        msg: "User already exists with this email",
        error: true,
        success: false,
      });
    }

    // HASH PASSWORD
    const encryptPassword = await bcrypt.hash(password, 10);

    // CREATE USER
    const user = await UserModel.create({
      name,
      email,
      password: encryptPassword,
      role,
    });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      msg: "User registered successfully",
      success: true,
      error: false,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    res.status(500).json({
      msg: error.message,
      error: true,
      success: false,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    //  Basic validation
    if (!email || !password) {
      return res.status(400).json({
        msg: "Email and password are required",
        success: false,
        error: true,
      });
    }

    // Find user by email
    const user = await UserModel.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({
        msg: "Invalid credentials",
        success: false,
        error: true,
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        msg: "Invalid credentials",
        success: false,
        error: true,
      });
    }

    // Generate JWT (24h expiration)
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );

    // Return response (exclude password)
    res.status(200).json({
      msg: "Login successful",
      success: true,
      error: false,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {}
};
