import db from "../config/db.js";
import type { CreateActivityDto } from "./dto/create-activity.dto.js";

export class ActivityService {
    async create(userId: number, dto: CreateActivityDto) {
        return db.orm.public.Activity.create({
            UserId: userId,
            Type: dto.type,
            StartTime: new Date(dto.startTime),
            EndTime: new Date(dto.endTime),
            Duration: dto.duration,
            Distance: dto.distance,
            AverageSpeed: dto.averageSpeed,
            Calories: dto.calories,
            UpdatedAt: new Date()
        });
    }
}