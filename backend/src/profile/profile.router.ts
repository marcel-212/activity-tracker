import express from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import { UpdateProfileDto } from "./dto/update-profile-dto.js";
import { validateDto } from "../middleware/validate.middleware.js";
import { ProfileController } from "./profile.controller.js";
import { ChangePasswordDto } from "./dto/change-password.dto.js";
import { DeleteUserDto } from "./dto/delete-user.dto.js";

const router = express.Router();
const profileController = new ProfileController();

router.get("/", authenticate, profileController.getProfile);
router.patch("/", authenticate, validateDto(UpdateProfileDto), profileController.updateProfile);
router.patch('/password', authenticate, validateDto(ChangePasswordDto), profileController.changePassword);
router.delete('/', authenticate, validateDto(DeleteUserDto), profileController.deleteUser);

export default router;