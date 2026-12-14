import { ReactNode } from 'react';
import { StyleSheet, ViewStyle, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '@/hooks/use-theme';
import { spacing } from '@/theme/spacing';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Props {
    children: ReactNode;
    style?: ViewStyle;
}

export default function ViewContainer({ children, style }: Props) {
    const colors = useTheme();
    const insets = useSafeAreaInsets();

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: colors.background,
            paddingTop: spacing.lg,
            paddingHorizontal: spacing.lg,
            paddingBottom: 70 + insets.bottom + spacing.lg,
            gap: spacing.lg,
        },
    });

    return (
        <SafeAreaView
            edges={['top', 'left', 'right']}
            style={[styles.container, style]}
        >
            <StatusBar
                barStyle={
                    colors.background === '#17252D'
                        ? 'light-content'
                        : 'dark-content'
                }
            />
            {children}
        </SafeAreaView>
    );
}