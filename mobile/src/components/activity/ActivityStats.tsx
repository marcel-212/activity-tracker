
import { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { useTheme } from '@/hooks/use-theme';
import { spacing } from '@/theme/spacing';
import { radius } from '@/theme/radius';
import { typography } from '@/theme/typography';
import type { GpsPoint } from '../../utils/activity/types';
import { calculateActivityStats } from '../../utils/activity/calculateActivityStats';

interface Props {
    points: GpsPoint[];
    duration: number;
    activityType: string;
}

export default function ActivityStats({
    points,
    duration,
    activityType,
}: Props) {
    const colors = useTheme();

    const stats = useMemo(
        () => calculateActivityStats(points, duration, activityType),
        [points, duration, activityType]
    );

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