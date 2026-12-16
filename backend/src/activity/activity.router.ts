import express from "express";
import { ActivityController } from "./activity.controller.js";
import { validateDto } from "../middleware/validate.middleware.js";
import { CreateActivityDto } from "./dto/create-activity.dto.js";
import { authenticate } from "../middleware/auth.middleware.js";

const router = express.Router();
const activityController = new ActivityController();

router.post("/", authenticate, validateDto(CreateActivityDto), activityController.create);

export default router;