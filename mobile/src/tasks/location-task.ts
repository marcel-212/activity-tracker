import * as TaskManager from 'expo-task-manager';
import * as Location from 'expo-location';

import { database, getActiveActivityId } from '@/utils/database';

export const LOCATION_TASK_NAME = 'activity-background-location';

TaskManager.defineTask(LOCATION_TASK_NAME, async ({ data, error }) => {
    if (error) {
        console.error('Background location error:', error);
        return;
    }

    if (!data) return;

    const activityId = await getActiveActivityId();

    if (activityId === null) return;

    const { locations } = data as {
        locations: Location.LocationObject[];
    };

    for (const location of locations) {
        await database.runAsync(
            `INSERT INTO gps_points (
                activity_id,
                latitude,
                longitude,
                accuracy,
                timestamp
            ) VALUES (?, ?, ?, ?, ?)`,
            activityId,
            location.coords.latitude,
            location.coords.longitude,
            location.coords.accuracy,
            new Date(location.timestamp).toISOString()
        );
    }
});