import { useState } from "react";
import {
    View,
    Text,
    Pressable,
    StyleSheet,
    KeyboardAvoidingView,
    ScrollView,
    Platform,
} from 'react-native';
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";


export default function AuthScreen() {
    const [isActiveLogin, setIsActiveLogin] = useState<boolean>(false);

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
                    {isActiveLogin ? (
                        <>
                            <LoginForm />
                            <Pressable onPress={() => setIsActiveLogin(false)}>
                                <Text>Nie masz jeszcze konta? Zarejestruj się</Text>
                            </Pressable>
                        </>
                    ) : (
                        <>
                            <RegisterForm />
                            <Pressable onPress={() => setIsActiveLogin(true)}>
                                <Text>Posiadasz już konto? Zaloguj się</Text>
                            </Pressable>
                        </>
                    )}
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 20,
    },
    box: {
        gap: 20,
    },
});