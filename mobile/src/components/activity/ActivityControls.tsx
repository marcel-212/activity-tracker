
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { spacing } from '@/theme/spacing';
import { radius } from '@/theme/radius';
import { typography } from '@/theme/typography';

interface Props {
    isActive: boolean;
    isPaused: boolean;
    onStart: () => void;
    onPause: () => void;
    onResume: () => void;
    onStop: () => void;
}

export default function ActivityControls({
    isActive,
    isPaused,
    onStart,
    onPause,
    onResume,
    onStop,
}: Props) {
    const colors = useTheme();

    const styles = StyleSheet.create({
        container: {
            flexDirection: 'row',
            gap: spacing.md,
        },
        button: {
            flex: 1,
            paddingVertical: spacing.md,
            borderRadius: radius.md,
            alignItems: 'center',
        },
        startButton: {
            backgroundColor: colors.primary,
        },
        pauseButton: {
            backgroundColor: colors.warning,
        },
        stopButton: {
            backgroundColor: colors.danger,
        },
        disabledButton: {
            opacity: 0.45,
        },
        buttonText: {
            color: colors.white,
            fontSize: typography.body,
            fontWeight: '700',
        },
    });

    return (
        <View style={styles.container}>
            <Pressable
                onPress={onStart}
                disabled={isActive}
                style={({ pressed }) => [
                    styles.button,
                    styles.startButton,
                    isActive && styles.disabledButton,
                    pressed && !isActive && { opacity: 0.75 },
                ]}
            >
                <Text style={styles.buttonText}>Rozpocznij</Text>
            </Pressable>

            <Pressable
                onPress={isPaused ? onResume : onPause}
                disabled={!isActive}
                style={({ pressed }) => [
                    styles.button,
                    styles.pauseButton,
                    !isActive && styles.disabledButton,
                    pressed && isActive && { opacity: 0.75 },
                ]}
            >
                <Text style={styles.buttonText}>
                    {isPaused ? 'Wznów' : 'Pauza'}
                </Text>
            </Pressable>

            <Pressable
                onPress={onStop}
                disabled={!isActive}
                style={({ pressed }) => [
                    styles.button,
                    styles.stopButton,
                    !isActive && styles.disabledButton,
                    pressed && isActive && { opacity: 0.75 },
                ]}
            >
                <Text style={styles.buttonText}>Zakończ</Text>
            </Pressable>
        </View>
    );
}
