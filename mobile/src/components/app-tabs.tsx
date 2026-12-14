import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/hooks/use-theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function AppTabs() {
    const colors = useTheme();
    const insets = useSafeAreaInsets();

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textSecondary,
                tabBarStyle: {
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    width: '100%',
                    backgroundColor: colors.background,
                    borderTopColor: colors.border,
                    height: 70 + insets.bottom,
                    paddingTop: 7,
                    paddingBottom: insets.bottom + 8,
                },
                tabBarItemStyle: {
                    flex: 1,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Start',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="home-outline" size={size} color={String(color ?? colors.textSecondary)} />
                    ),
                }}
            />

            <Tabs.Screen
                name="(activity)"
                options={{
                    title: 'Aktywność',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="walk-outline"
                            size={size}
                            color={String(color ?? colors.textSecondary)}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="history"
                options={{
                    title: 'Historia',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="time-outline" size={size} color={String(color ?? colors.textSecondary)} />
                    ),
                }}
            />

            <Tabs.Screen
                name="account"
                options={{
                    title: 'Konto',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="person-outline" size={size} color={String(color ?? colors.textSecondary)} />
                    ),
                }}
            />
        </Tabs>
    );
}