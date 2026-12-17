import { Redirect, Stack, useSegments } from 'expo-router';
import { Provider } from 'react-redux';

import { store } from '../api/store';
import { AuthInitializer } from '@/utils/auth/AuthInitializer';
import { useAuthStore } from '../zustand/auth.store';
import ToastProvider from '@/components/misc/ToastProvider';

import '@/tasks/location-task';

function NavigationGuard() {
    const segments = useSegments();

    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const isInitialized = useAuthStore((state) => state.isInitialized);

    if (!isInitialized) {
        return null;
    }

    const inAuthGroup = (segments as string[])[0] === '(auth)';

    if (!isAuthenticated && !inAuthGroup) {
        return <Redirect href="/(auth)" />;
    }

    if (isAuthenticated && inAuthGroup) {
        return <Redirect href="/(app)" />;
    }

    return (
        <Stack screenOptions={{ headerShown: false, animation: 'none'}}>
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(app)" />
        </Stack>
    );
}

export default function RootLayout() {
    return (
        <Provider store={store}>
            <AuthInitializer />
            <ToastProvider />
            <NavigationGuard />
        </Provider>
    );
}