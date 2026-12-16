import db from "../config/db.js";
import type { CreateActivityDto } from "./dto/create-activity.dto.js";

export class ActivityService {
    async create(userId: number, dto: CreateActivityDto) {
        return db.orm.public.Activity.create({
            userId,
            type: dto.type,
            startTime: new Date(dto.startTime),
            endTime: new Date(dto.endTime),
            duration: dto.duration,
            distance: dto.distance,
            averageSpeed: dto.averageSpeed,
            calories: dto.calories,
            updatedAt: new Date()
        });
    }
}