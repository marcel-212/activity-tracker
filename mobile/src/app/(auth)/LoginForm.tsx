import { useState } from 'react';
import { View, TextInput, Pressable, Text, StyleSheet } from 'react-native';
import { useLoginMutation } from '../../api/endpoints/auth.api';
import { useToastStore } from '../../zustand/toast.store';

export default function LoginForm() {
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');

    const [loginUser, { isLoading }] = useLoginMutation();

    const handleSubmit = async () => {
        if (isLoading) return;

        try {
            await loginUser({ login, password }).unwrap();
            useToastStore.getState().addToast('Zalogowano pomyślnie', 'success');
        } catch (error: any) {
            useToastStore.getState().addToast(
                error?.data?.message ?? 'Błąd logowania',
                'error'
            );
        }
    };

    return (
        <View style={styles.container}>
            <TextInput
                placeholder="Login"
                value={login}
                onChangeText={setLogin}
                autoCapitalize="none"
                style={styles.input}
            />

            <TextInput
                placeholder="Hasło"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                style={styles.input}
            />

            <Pressable
                onPress={handleSubmit}
                disabled={isLoading}
                style={styles.button}
            >
                <Text style={styles.buttonText}>
                    {isLoading ? 'Logowanie...' : 'Zaloguj'}
                </Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: 12,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 12,
    },
    button: {
        backgroundColor: '#2563eb',
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
    },
});