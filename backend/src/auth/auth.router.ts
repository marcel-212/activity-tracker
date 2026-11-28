import express from "express";
import { AuthController } from "./auth.controller.js";
import { validateDto } from "../middleware/validate.middleware.js";
import { RegisterDto } from "./dto/register.dto.js";
import { LoginDto } from "./dto/login.dto.js";
import { authenticate } from "../middleware/auth.middleware.js";

const router = express.Router();
const authController = new AuthController();

router.post("/register", validateDto(RegisterDto), authController.register);
router.post("/login", validateDto(LoginDto), authController.login);
router.post("/refresh", authController.refresh);
router.post("/logout", authController.logout);
router.get("/me", authenticate, authController.me);

export default router;