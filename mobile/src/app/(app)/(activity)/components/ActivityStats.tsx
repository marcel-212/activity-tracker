
import { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { useTheme } from '@/hooks/use-theme';
import { spacing } from '@/theme/spacing';
import { radius } from '@/theme/radius';
import { typography } from '@/theme/typography';
import type { GpsPoint } from './GpsDataTable';

interface Props {
    points: GpsPoint[];
    duration: number;
    activityType: string;
}

const USER_WEIGHT = 90;

export default function ActivityStats({
    points,
    duration,
    activityType,
}: Props) {
    const colors = useTheme();

    const stats = useMemo(() => {
        let distance = 0;
        let previousValidPoint: GpsPoint | null = null;

        for (const point of points) {
            if (point.accuracy === null || point.accuracy > 20) {
                continue;
            }

            if (!previousValidPoint) {
                previousValidPoint = point;
                continue;
            }

            const segmentDistance = getDistance(
                previousValidPoint.latitude,
                previousValidPoint.longitude,
                point.latitude,
                point.longitude,
            );

            const segmentTime =
                (new Date(point.timestamp).getTime() -
                    new Date(previousValidPoint.timestamp).getTime()) / 1000;

            const speed = segmentTime > 0
                ? (segmentDistance / segmentTime) * 3600
                : 0;

            const maxSpeed = activityType === 'running' || activityType === 'walking'
                ? 20
                : 80;

            if (speed <= maxSpeed) {
                distance += segmentDistance;
            }

            previousValidPoint = point;
        }

        const durationHours = duration / 3600;
        const averageSpeed = durationHours > 0
            ? distance / durationHours
            : 0;

        const metValues: Record<string, number> = {
            running: 9.8,
            walking: 3.5,
            cycling: 7.5,
            swimming: 8,
        };
        
        const caloriesPerKm: Record<string, number> = {
            walking: 55,
            running: 90,
            cycling: 35,
            swimming: 100,
        };

        const calories =
            distance * USER_WEIGHT *
            ((caloriesPerKm[activityType] ?? 55) / 90);

        return { distance, averageSpeed, calories };
    }, [points, duration, activityType]);

    const formatTime = (seconds: number) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const remainingSeconds = seconds % 60;

        return [
            hours.toString().padStart(2, '0'),
            minutes.toString().padStart(2, '0'),
            remainingSeconds.toString().padStart(2, '0'),
        ].join(':');
    };

    const styles = StyleSheet.create({
        container: {
            flexDirection: 'row',
            backgroundColor: colors.card,
            borderRadius: radius.md,
            borderWidth: 1,
            borderColor: colors.border,
            paddingVertical: spacing.md,
            paddingHorizontal: spacing.xs,
        },
        item: {
            flex: 1,
            alignItems: 'center',
            gap: spacing.xs,
        },
        label: {
            color: colors.textSecondary,
            fontSize: 10,
            textAlign: 'center',
        },
        value: {
            color: colors.text,
            fontSize: typography.body,
            fontWeight: '700',
        },
        unit: {
            color: colors.textSecondary,
            fontSize: 10,
        },
    });

    const items = [
        { label: 'Dystans', value: stats.distance.toFixed(2), unit: 'km' },
        { label: 'Średnia prędkość', value: stats.averageSpeed.toFixed(1), unit: 'km/h' },
        { label: 'Czas', value: formatTime(duration), unit: '' },
        { label: 'Spalone kalorie', value: Math.round(stats.calories).toString(), unit: 'kcal' },
    ];

    return (
        <View style={styles.container}>
            {items.map(item => (
                <View key={item.label} style={styles.item}>
                    <Text style={styles.label}>{item.label}</Text>
                    <Text style={styles.value}>{item.value}</Text>
                    {!!item.unit && (
                        <Text style={styles.unit}>{item.unit}</Text>
                    )}
                </View>
            ))}
        </View>
    );
}


//Haversine formuła do wyliczenia dystansu między dwoma punktami GPS w kilometrach
function getDistance(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number,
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
