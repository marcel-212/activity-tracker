import { View, Text, Pressable, StyleSheet } from 'react-native';

import { useTheme } from '@/hooks/use-theme';
import { spacing } from '@/theme/spacing';
import { radius } from '@/theme/radius';
import { typography } from '@/theme/typography';

interface Props {
    visible: boolean;
    onSave: () => void;
    onDiscard: () => void;
    startTime: string;
    endTime: string;
    duration: number;
    distance: number;
    averageSpeed: number;
    calories: number;
}

export default function ActivitySaveModal({
    visible,
    onSave,
    onDiscard,
    startTime,
    endTime,
    duration,
    distance,
    averageSpeed,
    calories,
}: Props) {
    const colors = useTheme();

    const formatClock = (value: string) =>
        new Date(value).toLocaleTimeString('pl-PL', {
            hour: '2-digit',
            minute: '2-digit',
        });

    const formatDuration = (seconds: number) => {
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
        overlay: {
            ...StyleSheet.absoluteFill,
            zIndex: 100,
            elevation: 100,
            backgroundColor: 'rgba(0,0,0,0.55)',
            justifyContent: 'center',
            alignItems: 'center',
            padding: spacing.lg,
            paddingBottom: 70 + spacing.lg,
        },
        modal: {
            width: '100%',
            maxWidth: 420,
            backgroundColor: colors.card,
            borderRadius: radius.lg,
            padding: spacing.lg,
            gap: spacing.lg,
        },
        title: {
            color: colors.text,
            fontSize: typography.heading,
            fontWeight: '700',
            textAlign: 'center',
        },
        description: {
            color: colors.textSecondary,
            fontSize: typography.body,
            textAlign: 'center',
        },
        timeRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            backgroundColor: colors.surface,
            padding: spacing.md,
            borderRadius: radius.md,
        },
        timeItem: {
            flex: 1,
            alignItems: 'center',
            gap: spacing.xs,
        },
        label: {
            color: colors.textSecondary,
            fontSize: typography.caption,
        },
        timeValue: {
            color: colors.text,
            fontSize: typography.body,
            fontWeight: '700',
        },
        statsGrid: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: spacing.sm,
        },
        statItem: {
            width: '48%',
            flexGrow: 1,
            backgroundColor: colors.surfaceAlt,
            borderRadius: radius.md,
            padding: spacing.md,
            gap: spacing.xs,
        },
        statLabel: {
            color: colors.textSecondary,
            fontSize: typography.caption,
        },
        statValue: {
            color: colors.text,
            fontSize: typography.subtitle,
            fontWeight: '700',
        },
        buttons: {
            gap: spacing.sm,
        },
        button: {
            padding: spacing.md,
            borderRadius: radius.md,
            alignItems: 'center',
        },
        saveButton: {
            backgroundColor: colors.primary,
        },
        discardButton: {
            backgroundColor: colors.surface,
        },
        saveText: {
            color: colors.white,
            fontWeight: '600',
        },
        discardText: {
            color: colors.text,
            fontWeight: '600',
        },
    });

    const stats = [
        { label: 'Dystans', value: distance.toFixed(2), unit: 'km' },
        { label: 'Średnia prędkość', value: averageSpeed.toFixed(1), unit: 'km/h' },
        { label: 'Czas trwania', value: formatDuration(duration), unit: '' },
        { label: 'Spalone kalorie', value: Math.round(calories).toString(), unit: 'kcal' },
    ];

    return (
        <>
            {visible && (
                <View style={styles.overlay}>
                    <View style={styles.modal}>
                        <Text style={styles.title}>Aktywność zakończona!</Text>

                        <Text style={styles.description}>
                            Oto podsumowanie Twojego treningu.
                        </Text>

                        <View style={styles.timeRow}>
                            <View style={styles.timeItem}>
                                <Text style={styles.label}>Rozpoczęcie</Text>
                                <Text style={styles.timeValue}>
                                    {formatClock(startTime)}
                                </Text>
                            </View>

                            <View style={styles.timeItem}>
                                <Text style={styles.label}>Zakończenie</Text>
                                <Text style={styles.timeValue}>
                                    {formatClock(endTime)}
                                </Text>
                            </View>
                        </View>

                        <View style={styles.statsGrid}>
                            {stats.map((stat) => (
                                <View key={stat.label} style={styles.statItem}>
                                    <Text style={styles.statLabel}>{stat.label}</Text>
                                    <Text style={styles.statValue}>
                                        {stat.value} {stat.unit}
                                    </Text>
                                </View>
                            ))}
                        </View>

                        <Text style={styles.description}>
                            Czy chcesz zachować tę aktywność?
                        </Text>

                        <View style={styles.buttons}>
                            <Pressable
                                style={[styles.button, styles.saveButton]}
                                onPress={onSave}
                            >
                                <Text style={styles.saveText}>Zapisz</Text>
                            </Pressable>

                            <Pressable
                                style={[styles.button, styles.discardButton]}
                                onPress={onDiscard}
                            >
                                <Text style={styles.discardText}>Nie zapisuj</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            )}
        </>
    );
}
