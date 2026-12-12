import { useEffect, useRef } from 'react';
import {
    View,
    Text,
    Pressable,
    StyleSheet,
    Animated,
} from 'react-native';

import { useToastStore, ToastType } from '@/zustand/toast.store';

const COLORS: Record<ToastType, string> = {
    success: '#16a34a',
    error: '#dc2626',
    info: '#2563eb',
};

function ToastItem({ toast, onDismiss }: {
    toast: {
        id: number;
        message: string;
        type: ToastType;
        duration: number;
        isExiting: boolean;
    };
    onDismiss: () => void;
}) {
    const progress = useRef(new Animated.Value(1)).current;
    const opacity = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(-15)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(opacity, {
                toValue: 1,
                duration: 250,
                useNativeDriver: true,
            }),
            Animated.timing(translateY, {
                toValue: 0,
                duration: 250,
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
                    duration: 250,
                    useNativeDriver: true,
                }),
                Animated.timing(translateY, {
                    toValue: -15,
                    duration: 250,
                    useNativeDriver: true,
                }),
            ]).start();
        }
    }, [toast.isExiting]);

    return (
        <Animated.View
            style={[
                styles.toast,
                {
                    opacity,
                    transform: [{ translateY }],
                    borderLeftColor: COLORS[toast.type],
                },
            ]}
        >
            <View style={styles.content}>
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
                            backgroundColor: COLORS[toast.type],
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

    return (
        <View pointerEvents="box-none" style={styles.container}>
            {toasts.map((toast) => (
                <ToastItem
                    key={toast.id}
                    toast={toast}
                    onDismiss={() => dismissToast(toast.id)}
                />
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: 55,
        left: 16,
        right: 16,
        zIndex: 9999,
        gap: 10,
    },
    toast: {
        backgroundColor: '#fff',
        borderRadius: 12,
        borderLeftWidth: 4,
        overflow: 'hidden',
        elevation: 5,
        shadowColor: '#000',
        shadowOpacity: 0.12,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 3 },
    },
    content: {
        minHeight: 54,
        paddingHorizontal: 14,
        paddingVertical: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
    },
    message: {
        flex: 1,
        color: '#1f2937',
        fontSize: 14,
    },
    close: {
        color: '#6b7280',
        fontSize: 24,
        lineHeight: 26,
    },
    progressBackground: {
        height: 3,
        backgroundColor: '#e5e7eb',
    },
    progressBar: {
        height: '100%',
    },
});