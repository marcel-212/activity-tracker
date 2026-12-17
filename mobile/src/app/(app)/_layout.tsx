import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/misc/animated-icon';
import AppTabs from '@/components/misc/app-tabs';

export default function AppLayout() {
    const colorScheme = useColorScheme();

    return (
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
            {/*<AnimatedSplashOverlay />*/}
            <AppTabs/>
        </ThemeProvider>
    );
}