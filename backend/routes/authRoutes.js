
import express from "express";

import {
  registerUser,
  loginUser,
  loginAdmin
} from "../controllers/authController.js";

const router = express.Router();

// User registration
router.post("/register", registerUser);

// User login
router.post("/login", loginUser);

// Admin login
router.post("/admin-login", loginAdmin);

export default router;
