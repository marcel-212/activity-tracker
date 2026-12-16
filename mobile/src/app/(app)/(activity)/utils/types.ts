import { ActivityType } from "./constants";

export interface Activity {
    id: number;
    userId: number;
    type: ActivityType;
    startTime: string;
    endTime: string;
    duration: number;
    distance: number;
    averageSpeed: number;
    calories: number;
    createdAt: string;
    updatedAt: string;
}

export interface CreateActivityDto {
    type: Activity['type'];
    startTime: string;
    endTime: string;
    duration: number;
    distance: number;
    averageSpeed: number;
    calories: number;
}

export interface GpsPoint {
    id: number;
    latitude: number;
    longitude: number;
    accuracy: number | null;
    timestamp: string;
}

