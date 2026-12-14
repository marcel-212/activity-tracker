import { View, Text, ScrollView, StyleSheet } from 'react-native';

import { useTheme } from '@/hooks/use-theme';
import { spacing } from '@/theme/spacing';
import { radius } from '@/theme/radius';
import { typography } from '@/theme/typography';

export interface GpsPoint {
    id: number;
    latitude: number;
    longitude: number;
    accuracy: number | null;
    timestamp: string;
}

interface Props {
    points: GpsPoint[];
}

export default function GpsDataTable({ points }: Props) {
    const colors = useTheme();

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: radius.md,
            overflow: 'hidden',
        },
        header: {
            flexDirection: 'row',
            padding: spacing.md,
            backgroundColor: colors.surface,
        },
        row: {
            flexDirection: 'row',
            padding: spacing.md,
            borderTopWidth: 1,
            borderTopColor: colors.border,
        },
        cell: {
            flex: 1,
            color: colors.text,
            fontSize: typography.caption,
        },
        headerText: {
            fontWeight: '700',
            color: colors.text,
        },
        empty: {
            padding: spacing.lg,
            alignItems: 'center',
        },
        emptyText: {
            color: colors.textSecondary,
            fontSize: typography.body,
        },
    });

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={[styles.cell, styles.headerText]}>#</Text>
                <Text style={[styles.cell, styles.headerText]}>Latitude</Text>
                <Text style={[styles.cell, styles.headerText]}>Longitude</Text>
                <Text style={[styles.cell, styles.headerText]}>Dokładność</Text>
            </View>

            <ScrollView>
                {points.length === 0 ? (
                    <View style={styles.empty}>
                        <Text style={styles.emptyText}>
                            Brak odczytów GPS
                        </Text>
                    </View>
                ) : (
                    points.map((point) => (
                        <View key={point.id} style={styles.row}>
                            <Text style={styles.cell}>{point.id}</Text>
                            <Text style={styles.cell}>{point.latitude.toFixed(6)}</Text>
                            <Text style={styles.cell}>{point.longitude.toFixed(6)}</Text>
                            <Text style={styles.cell}>
                                {point.accuracy !== null
                                    ? `${point.accuracy.toFixed(1)} m`
                                    : '—'}
                            </Text>
                        </View>
                    ))
                )}
            </ScrollView>
        </View>
    );
}