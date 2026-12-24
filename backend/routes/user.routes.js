import express from "express";
import {
  checkAuth,
  loginUser,
  logout,
  registerUser,
  updateUserProfile,
} from "../controller/user.controller.js";
import authUser from "../middlewares/authUser.js";
import { uploadProfileImage } from "../config/multer.js";

const router = express.Router();

const handleProfileUpload = (req, res, next) => {
  uploadProfileImage.single("profileImage")(req, res, (err) => {
    if (err) {
      return res.status(400).json({
        success: false,
        message: err.message || "Invalid image upload",
      });
    }
    next();
  });
};

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/is-auth", authUser, checkAuth);
router.get("/logout", authUser, logout);
router.put("/profile", authUser, handleProfileUpload, updateUserProfile);

export default router;
