
import { useState } from 'react';
import {
    View,
    Text,
    Pressable,
    StyleSheet,
    KeyboardAvoidingView,
    ScrollView,
    Platform,
} from 'react-native';

import LoginForm from '../../components/auth/LoginForm';
import RegisterForm from '../../components/auth/RegisterForm';

import { spacing } from '@/theme/spacing';
import { radius } from '@/theme/radius';
import { typography } from '@/theme/typography';
import { useTheme } from '@/hooks/use-theme';

export default function AuthScreen() {
    const [isActiveLogin, setIsActiveLogin] = useState(true);
    const colors = useTheme();

    const styles = createStyles(colors);
    
    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.box}>
                    <View style={styles.logoContainer}>
                        <Text style={styles.logo}>🏃</Text>
                    </View>

                    <View style={styles.header}>
                        <Text style={styles.appName}>Activity Tracker</Text>
                        <Text style={styles.headerSubtitle}>
                            Twój ruch, Twoje postępy.
                        </Text>
                    </View>

                    <View style={styles.formCard}>
                        {isActiveLogin ? <LoginForm /> : <RegisterForm />}

                        <View style={styles.footer}>
                            <Text style={styles.footerText}>
                                {isActiveLogin
                                    ? 'Nie masz jeszcze konta?'
                                    : 'Posiadasz już konto?'}
                            </Text>

                            <Pressable
                                onPress={() => setIsActiveLogin(!isActiveLogin)}
                                style={({ pressed }) => [
                                    styles.switchButton,
                                    pressed && styles.switchButtonPressed,
                                ]}
                            >
                                <Text style={styles.switchText}>
                                    {isActiveLogin ? 'Zarejestruj się' : 'Zaloguj się'}
                                </Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
function createStyles(colors: ReturnType<typeof useTheme>) {
    return StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: colors.background,
        },
        scrollContent: {
            flexGrow: 1,
            justifyContent: 'center',
            padding: spacing.lg,
        },
        box: {
            width: '100%',
            maxWidth: 440,
            alignSelf: 'center',
            gap: spacing.lg,
        },
        logoContainer: {
            width: 76,
            height: 76,
            borderRadius: radius.xl,
            backgroundColor: colors.surface,
            alignItems: 'center',
            justifyContent: 'center',
            alignSelf: 'center',
        },
        logo: {
            fontSize: 38,
        },
        header: {
            alignItems: 'center',
            gap: spacing.xs,
        },
        appName: {
            fontSize: typography.heading,
            fontWeight: '700',
            color: colors.text,
        },
        headerSubtitle: {
            fontSize: typography.body,
            color: colors.textSecondary,
        },
        formCard: {
            backgroundColor: colors.surface,
            padding: spacing.lg,
            borderRadius: radius.xl,
            gap: spacing.lg,
            borderWidth: 1,
            borderColor: colors.border,
        },
        footer: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            gap: spacing.xs,
        },
        footerText: {
            fontSize: typography.small,
            color: colors.textSecondary,
        },
        switchButton: {
            paddingVertical: spacing.xs,
        },
        switchButtonPressed: {
            opacity: 0.6,
        },
        switchText: {
            fontSize: typography.small,
            fontWeight: '700',
            color: colors.primary,
        },
})};
