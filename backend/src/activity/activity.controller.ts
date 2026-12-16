import { Request, Response } from "express";
import { ActivityService } from "./activity.service.js";
import { CreateActivityDto } from "./dto/create-activity.dto.js";
import { handleError } from "../config/handle-error.js";

export class ActivityController {
    private activityService = new ActivityService();
    
    create = async (
        req: Request<{}, {}, CreateActivityDto>,
        res: Response
    ): Promise<void> => {
        try{
            const activity = await this.activityService.create(
                req.userId!,
                req.body
            );

            res.status(201).json({
                message: 'Utworzono aktywność',
                activity
            });
        } catch (error) {
            handleError(error, res, 'Błąd tworzenia aktyności');
        }
    }
}