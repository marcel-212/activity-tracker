import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useAuthStore } from '@/zustand/auth.store';
import { useLogoutMutation } from '@/api/endpoints/auth.api';
import { useToastStore } from '@/zustand/toast.store';

export default function HomeScreen() {
    const user = useAuthStore((state) => state.user);
    const [logout, { isLoading }] = useLogoutMutation();

    const handleLogout = async () => {
        if (isLoading) return;

        try {
            await logout().unwrap();

            useToastStore.getState().addToast(
                'Wylogowano pomyślnie',
                'success'
            );
        } catch {
            useToastStore.getState().addToast(
                'Wystąpił błąd podczas wylogowania',
                'error'
            );
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Jesteś zalogowany!</Text>

            <Text style={styles.login}>
                Użytkownik: {user?.login ?? 'Nieznany'}
            </Text>

            <Pressable
                style={styles.button}
                onPress={handleLogout}
                disabled={isLoading}
            >
                <Text style={styles.buttonText}>
                    {isLoading ? 'Wylogowywanie...' : 'Wyloguj'}
                </Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
        gap: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
    },
    login: {
        fontSize: 16,
        color: '#666',
    },
    button: {
        backgroundColor: '#dc2626',
        paddingVertical: 14,
        paddingHorizontal: 32,
        borderRadius: 10,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});