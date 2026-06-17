import { Router } from "express";
import {
  loginController,
  registerController,
  logoutController,
  profileController,
} from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";
const authRouter = Router();

/**
 * @route POST /api/auth/login
 * @desc Login user
 * @access Public
 */
authRouter.post("/login", loginController);
/**
 * @route POST /api/auth/register
 * @desc Register user
 * @access Public
 */
authRouter.post("/register", registerController);

/**
 * @route POST /api/auth/logout
 * @desc Logout user
 * @access Private
 */
authRouter.post("/logout", authMiddleware, logoutController);

/**
 * @route GET /api/auth/profile
 * @desc Get user profile
 * @access Private
 */
authRouter.get("/profile", authMiddleware, profileController);

export default authRouter;
