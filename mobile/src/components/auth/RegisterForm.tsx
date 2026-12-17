
import { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    Pressable,
    StyleSheet,
} from 'react-native';

import { useRegisterMutation } from '../../api/endpoints/auth.api';
import { useToastStore } from '../../zustand/toast.store';
import { typography } from '@/theme/typography';
import { spacing } from '@/theme/spacing';
import { radius } from '@/theme/radius';
import { useTheme } from '@/hooks/use-theme';

export default function RegisterForm() {
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');
    const [passwordRe, setPasswordRe] = useState('');
    const [focusedInput, setFocusedInput] = useState<string | null>(null);
    const [hovered, setHovered] = useState(false);

    const [register, { isLoading }] = useRegisterMutation();

    const colors = useTheme();
    const styles = createStyles(colors);

    const handleSubmit = async () => {
        if (isLoading) return;

        if (!login.trim()) {
            useToastStore.getState().addToast('Wprowadź login', 'error');
            return;
        }

        if (!email) {
            useToastStore.getState().addToast('Wprowadź Email', 'error');
            return;
        }

        if (!password) {
            useToastStore.getState().addToast('Wprowadź hasło', 'error');
            return;
        }

        if (password !== passwordRe) {
            useToastStore.getState().addToast('Hasła muszą się zgadzać');
            return;
        }

        try {
            await register({
                login,
                email,
                password
            }).unwrap();

            useToastStore.getState().addToast('Konto utworzone', 'success');
        } catch (error: any) {
            useToastStore.getState().addToast(
                error?.data?.errors.join('\n') ?? 'Błąd rejestracji',
                'error'
            );
        }
    };

    const disabled =
        isLoading ||
        !login.trim() ||
        !email.trim() || 
        !password ||
        !passwordRe

    const inputStyle = (name: string) => [
        styles.input,
        focusedInput === name && styles.inputFocused,
        isLoading && styles.inputDisabled,
    ];

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Utwórz konto</Text>
            <Text style={styles.subtitle}>Dołącz do nas i zacznij swoją przygodę</Text>

            <TextInput
                placeholder="Login"
                placeholderTextColor={colors.textSecondary}
                value={login}
                onChangeText={setLogin}
                autoCapitalize="none"
                editable={!isLoading}
                onFocus={() => setFocusedInput('login')}
                onBlur={() => setFocusedInput(null)}
                style={inputStyle('login')}
            />
            
            <TextInput
                placeholder="Email"
                placeholderTextColor={colors.textSecondary}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                editable={!isLoading}
                onFocus={() => setFocusedInput('email')}
                onBlur={() => setFocusedInput(null)}
                style={inputStyle('email')}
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
                style={inputStyle('password')}
            />

            <TextInput
                placeholder="Hasło - powtórzenie"
                placeholderTextColor={colors.textSecondary}
                value={passwordRe}
                onChangeText={setPasswordRe}
                secureTextEntry
                editable={!isLoading}
                onFocus={() => setFocusedInput('passwordRe')}
                onBlur={() => setFocusedInput(null)}
                style={inputStyle('passwordRe')}
            />

            <Pressable
                onPress={handleSubmit}
                disabled={disabled}
                onHoverIn={() => setHovered(true)}
                onHoverOut={() => setHovered(false)}
                style={({ pressed }) => [
                    styles.button,
                    hovered && !disabled && styles.buttonHover,
                    pressed && !disabled && styles.buttonActive,
                    disabled && styles.buttonDisabled,
                ]}
            >
                <Text style={styles.buttonText}>
                    {isLoading ? 'Rejestrowanie...' : 'Zarejestruj się'}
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
