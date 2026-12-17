
import { useAuthStore } from '@/zustand/auth.store';
import type { GpsPoint } from './types';


export function calculateActivityStats(
    points: GpsPoint[],
    duration: number,
    activityType: string
) {
    let distance = 0;
    let previousValidPoint: GpsPoint | null = null;

    const weight = useAuthStore.getState().user?.weight ?? 80;

    for (const point of points) {
        if (point.accuracy === null || point.accuracy > 20) continue;

        if (!previousValidPoint) {
            previousValidPoint = point;
            continue;
        }

        const segmentDistance = getDistance(
            previousValidPoint.latitude,
            previousValidPoint.longitude,
            point.latitude,
            point.longitude
        );

        const segmentTime =
            (new Date(point.timestamp).getTime() -
                new Date(previousValidPoint.timestamp).getTime()) / 1000;

        const speed = segmentTime > 0
            ? (segmentDistance / segmentTime) * 3600
            : 0;

        const maxSpeed =
            activityType === 'running' || activityType === 'walking'
                ? 20
                : 80;

        if (speed <= maxSpeed) distance += segmentDistance;

        previousValidPoint = point;
    }

    const durationHours = duration / 3600;
    const averageSpeed = durationHours > 0 ? distance / durationHours : 0;

    const caloriesPerKm: Record<string, number> = {
        walking: 55,
        running: 90,
        cycling: 35,
        swimming: 100,
    };

    const calories =
        distance * weight *
        ((caloriesPerKm[activityType] ?? 55) / 90);

    return { distance, averageSpeed, calories };
}

//Haversine formuła do wyliczenia dystansu między dwoma punktami GPS w kilometrach
function getDistance(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
) {
    const toRadians = (degrees: number) => degrees * Math.PI / 180;
    const earthRadius = 6371;

    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);

    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(toRadians(lat1)) *
        Math.cos(toRadians(lat2)) *
        Math.sin(dLon / 2) ** 2;

    return earthRadius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
