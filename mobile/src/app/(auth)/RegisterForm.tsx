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

export default function RegisterForm() {
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');

    const [register, { isLoading }] = useRegisterMutation();

    const handleSubmit = async () => {
        if (isLoading) return;

        try {
            await register({
                login,
                password,
                firstName,
                lastName,
            }).unwrap();

            useToastStore.getState().addToast(
                'Konto utworzone',
                'success'
            );
        } catch (error: any) {
            useToastStore.getState().addToast(
                error?.data?.message ?? 'Błąd rejestracji',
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

            <TextInput
                placeholder="Imię"
                value={firstName}
                onChangeText={setFirstName}
                style={styles.input}
            />

            <TextInput
                placeholder="Nazwisko"
                value={lastName}
                onChangeText={setLastName}
                style={styles.input}
            />

            <Pressable
                onPress={handleSubmit}
                disabled={isLoading}
                style={styles.button}
            >
                <Text style={styles.buttonText}>
                    {isLoading ? 'Rejestrowanie...' : 'Zarejestruj'}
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