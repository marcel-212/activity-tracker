
import { useState } from 'react';
import {
    View,
    TextInput,
    Pressable,
    Text,
    StyleSheet,
} from 'react-native';

import { useLoginMutation } from '../../api/endpoints/auth.api';
import { useToastStore } from '../../zustand/toast.store';
import { typography } from '@/theme/typography';
import { spacing } from '@/theme/spacing';
import { radius } from '@/theme/radius';
import { useTheme } from '@/hooks/use-theme';

export default function LoginForm() {
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const [focusedInput, setFocusedInput] = useState<string | null>(null);
    const [hovered, setHovered] = useState(false);

    const colors = useTheme();
    const styles = createStyles(colors);

    const [loginUser, { isLoading }] = useLoginMutation();

    const handleSubmit = async () => {
        if (isLoading) return;

        try {
            await loginUser({ login, password }).unwrap();
            useToastStore.getState().addToast('Zalogowano pomyślnie', 'success');
        } catch (error: any) {
            useToastStore.getState().addToast(
                error?.data?.errors.join('\n') ?? 'Błąd logowania',
                'error'
            );
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Witaj ponownie</Text>
            <Text style={styles.subtitle}>Zaloguj się na swoje konto</Text>

            <TextInput
                placeholder="Login"
                placeholderTextColor={colors.textSecondary}
                value={login}
                onChangeText={setLogin}
                autoCapitalize="none"
                editable={!isLoading}
                onFocus={() => setFocusedInput('login')}
                onBlur={() => setFocusedInput(null)}
                style={[
                    styles.input,
                    focusedInput === 'login' && styles.inputFocused,
                    isLoading && styles.inputDisabled,
                ]}
            />

            <TextInput
                placeholder="Hasło"
                placeholderTextColor={colors.textSecondary}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                editable={!isLoading}
                onFocus={() => setFocusedInput('password')}
                onBlur={() => setFocusedInput(null)}
                style={[
                    styles.input,
                    focusedInput === 'password' && styles.inputFocused,
                    isLoading && styles.inputDisabled,
                ]}
            />

            <Pressable
                onPress={handleSubmit}
                disabled={isLoading || !login.trim() || !password}
                onHoverIn={() => setHovered(true)}
                onHoverOut={() => setHovered(false)}
                style={({ pressed }) => [
                    styles.button,
                    hovered && styles.buttonHover,
                    pressed && styles.buttonActive,
                    (isLoading || !login.trim() || !password) &&
                        styles.buttonDisabled,
                ]}
            >
                <Text style={styles.buttonText}>
                    {isLoading ? 'Logowanie...' : 'Zaloguj się'}
                </Text>
            </Pressable>
        </View>
    );
}

const createStyles = (colors: ReturnType<typeof useTheme>) => {
    return StyleSheet.create({
        container: {
            gap: spacing.md,
        },
        title: {
            fontSize: typography.heading,
            fontWeight: '700',
            color: colors.text,
        },
        subtitle: {
            fontSize: typography.body,
            color: colors.textSecondary,
            marginBottom: spacing.sm,
        },
        input: {
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: radius.md,
            padding: spacing.md,
            fontSize: typography.body,
            color: colors.text,
            backgroundColor: colors.surfaceAlt,
            minHeight: 54,
        },
        inputFocused: {
            borderColor: colors.primary,
            borderWidth: 2,
        },
        inputDisabled: {
            opacity: 0.6,
        },
        button: {
            backgroundColor: colors.primary,
            padding: spacing.md,
            borderRadius: radius.md,
            alignItems: 'center',
            minHeight: 54,
            justifyContent: 'center',
            marginTop: spacing.sm,
        },
        buttonHover: {
            backgroundColor: colors.primaryDark,
        },
        buttonActive: {
            opacity: 0.85,
            transform: [{ scale: 0.98 }],
        },
        buttonDisabled: {
            opacity: 0.5,
        },
        buttonText: {
            color: colors.white,
            fontSize: typography.body,
            fontWeight: '700',
        },
    }
)};
