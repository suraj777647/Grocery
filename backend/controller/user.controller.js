import fs from "fs";
import path from "path";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// register user: /api/user/register
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Please fill all the fields", success: false });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "User already exists", success: false });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      name,
      email,
      password: hashedPassword,
    });
    await user.save();
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.cookie("token", token, {
      httpOnly: true, // Prevents client-side JavaScript from accessing the cookie
      secure: process.env.NODE_ENV === "production", // Use secure cookies in production
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax", // Prevent CSRF attacks
      maxAge: 7 * 24 * 60 * 60 * 1000, // Cookie expiration time (7 days)
    });
    res.status(201).json({
      message: "User registered successfully",
      success: true,
      user: {
        name: user.name,
        email: user.email,
      },
      token,
    });
  } catch (error) {
    console.error("Error in registerUser:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// login user: /api/user/login

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Please fill all the fields", success: false });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ message: "User does not exist", success: false });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ message: "Invalid credentials", success: false });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.status(200).json({
      message: "Logged in successfull",
      success: true,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone || "",
        profileImage: user.profileImage || "",
        dateOfBirth: user.dateOfBirth || "",
        gender: user.gender || "",
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error("Error in loginUser:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// check auth : /api/user/is-auth
export const checkAuth = async (req, res) => {
  try {
    const userId = req.user;

    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res
        .status(404)
        .json({ message: "User not found", success: false });
    }
    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.error("Error in checkAuth:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
// logout user: /api/user/logout
export const logout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    });
    return res.status(200).json({
      message: "Logged out successfully",
      success: true,
    });
  } catch (error) {
    console.error("Error in logout:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// update user profile: PUT /api/user/profile
export const updateUserProfile = async (req, res) => {
  try {
    const userId = req.user;
    const { name, phone, dateOfBirth, gender, removeImage } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    if (name !== undefined) {
      const trimmedName = String(name).trim();
      if (trimmedName.length < 2 || trimmedName.length > 60) {
        return res.status(400).json({
          success: false,
          message: "Full name must be between 2 and 60 characters",
        });
      }
      user.name = trimmedName;
    }

    if (phone !== undefined) {
      const trimmedPhone = String(phone).trim();
      if (trimmedPhone !== "") {
        const digitsOnly = trimmedPhone.replace(/[\s-]/g, "");
        if (!/^\+?\d{7,15}$/.test(digitsOnly)) {
          return res.status(400).json({
            success: false,
            message: "Please enter a valid phone number (7 to 15 digits)",
          });
        }
      }
      user.phone = trimmedPhone;
    }

    if (dateOfBirth !== undefined) {
      const dob = String(dateOfBirth).trim();
      if (dob !== "") {
        const parsed = new Date(dob);
        if (Number.isNaN(parsed.getTime()) || parsed > new Date()) {
          return res.status(400).json({
            success: false,
            message: "Please enter a valid date of birth",
          });
        }
      }
      user.dateOfBirth = dob;
    }

    if (gender !== undefined) {
      const allowedGenders = [
        "",
        "Male",
        "Female",
        "Other",
        "Prefer not to say",
      ];
      if (!allowedGenders.includes(gender)) {
        return res.status(400).json({
          success: false,
          message: "Invalid gender selection",
        });
      }
      user.gender = gender;
    }

    const deleteOldImage = (filename) => {
      if (!filename) return;
      const filePath = path.resolve("uploads", filename);
      if (fs.existsSync(filePath)) {
        fs.unlink(filePath, () => {});
      }
    };

    if (req.file) {
      deleteOldImage(user.profileImage);
      user.profileImage = req.file.filename;
    } else if (removeImage === "true" || removeImage === true) {
      deleteOldImage(user.profileImage);
      user.profileImage = "";
    }

    await user.save();

    const safeUser = await User.findById(userId).select("-password");
    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: safeUser,
    });
  } catch (error) {
    console.error("Error in updateUserProfile:", error);
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};
