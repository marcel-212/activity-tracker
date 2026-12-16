import { useEffect, useRef } from 'react';
import {
    View,
    Text,
    Pressable,
    StyleSheet,
    Animated,
} from 'react-native';

import { useToastStore, ToastType } from '@/zustand/toast.store';
import { spacing } from '@/theme/spacing';
import { radius } from '@/theme/radius';
import { typography } from '@/theme/typography';
import { useTheme } from '@/hooks/use-theme';

function ToastItem({
    toast,
    onDismiss,
    colors,
}: {
    toast: {
        id: number;
        message: string;
        type: ToastType;
        duration: number;
        isExiting: boolean;
    };
    onDismiss: () => void;
    colors: ReturnType<typeof useTheme>;
}) {
    const progress = useRef(new Animated.Value(1)).current;
    const opacity = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(20)).current;

    const styles = createStyles(colors);

    const STATUS_COLORS: Record<ToastType, string> = {
        success: colors.success,
        error: colors.danger,
        info: colors.primary,
    };

    useEffect(() => {
        Animated.parallel([
            Animated.timing(opacity, {
                toValue: 1,
                duration: 250,
                useNativeDriver: true,
            }),
            Animated.spring(translateY, {
                toValue: 0,
                tension: 65,
                friction: 9,
                useNativeDriver: true,
            }),
            Animated.timing(progress, {
                toValue: 0,
                duration: toast.duration,
                useNativeDriver: false,
            }),
        ]).start();

        return () => {
            progress.stopAnimation();
        };
    }, []);

    useEffect(() => {
        if (toast.isExiting) {
            Animated.parallel([
                Animated.timing(opacity, {
                    toValue: 0,
                    duration: 200,
                    useNativeDriver: true,
                }),
                Animated.timing(translateY, {
                    toValue: 15,
                    duration: 200,
                    useNativeDriver: true,
                }),
            ]).start();
        }
    }, [toast.isExiting]);

    const statusColor = STATUS_COLORS[toast.type];

    return (
        <Animated.View
            style={[
                styles.toast,
                {
                    opacity,
                    transform: [{ translateY }],
                },
            ]}
        >
            <View style={[styles.indicator, { backgroundColor: statusColor }]} />

            <View style={styles.content}>
                <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
                <Text style={styles.message}>{toast.message}</Text>

                <Pressable onPress={onDismiss} hitSlop={10}>
                    <Text style={styles.close}>×</Text>
                </Pressable>
            </View>

            <View style={styles.progressBackground}>
                <Animated.View
                    style={[
                        styles.progressBar,
                        {
                            backgroundColor: statusColor,
                            width: progress.interpolate({
                                inputRange: [0, 1],
                                outputRange: ['0%', '100%'],
                            }),
                        },
                    ]}
                />
            </View>
        </Animated.View>
    );
}

export default function ToastProvider() {
    const toasts = useToastStore((state) => state.toasts);
    const dismissToast = useToastStore((state) => state.dismissToast);
    const colors = useTheme();

    const styles = createStyles(colors);

    return (
        <View pointerEvents="box-none" style={styles.container}>
            {toasts.map((toast) => (
                <ToastItem
                    key={toast.id}
                    toast={toast}
                    onDismiss={() => dismissToast(toast.id)}
                    colors={colors}
                />
            ))}
        </View>
    );
}

function createStyles(colors: ReturnType<typeof useTheme>) {
    return StyleSheet.create({
        container: {
            position: 'absolute',
            bottom: 60,
            left: spacing.md,
            right: spacing.md,
            zIndex: 9999,
            elevation: 9999,
            gap: spacing.sm,
        },
        toast: {
            backgroundColor: colors.card,
            borderRadius: radius.md,
            overflow: 'hidden',
            elevation: 4,
            shadowColor: colors.text,
            shadowOpacity: 0.1,
            shadowRadius: 10,
            shadowOffset: { width: 0, height: 3 },
        },
        indicator: {
            height: 3,
            width: '100%',
        },
        content: {
            minHeight: 58,
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.sm,
            flexDirection: 'row',
            alignItems: 'center',
            gap: spacing.sm,
        },
        statusDot: {
            width: 9,
            height: 9,
            borderRadius: radius.full,
        },
        message: {
            flex: 1,
            color: colors.text,
            fontSize: typography.body,
            fontWeight: '500',
        },
        close: {
            color: colors.textSecondary,
            fontSize: 24,
            lineHeight: 26,
            paddingLeft: spacing.xs,
        },
        progressBackground: {
            height: 2,
            backgroundColor: colors.surface,
        },
        progressBar: {
            height: '100%',
        },
    });
}