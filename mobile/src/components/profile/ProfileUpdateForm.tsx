
import { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    Pressable,
    StyleSheet,
} from 'react-native';

import { useTheme } from '@/hooks/use-theme';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import { useAuthStore } from '@/zustand/auth.store';
import { useUpdateProfileMutation } from '@/api/endpoints/profile.api';

import type { UpdateProfileDto } from '../../utils/profile/types';
import { useToastStore } from '@/zustand/toast.store';

const genders = [
    { label: 'Mężczyzna', value: 'male' },
    { label: 'Kobieta', value: 'female' },
    { label: 'Inna', value: 'other' },
] as const;

export default function ProfileUpdateForm() {
    const colors = useTheme();
    const user = useAuthStore((state) => state.user);

    const [updateProfile, { isLoading }] = useUpdateProfileMutation();

    const [login, setLogin] = useState(user?.login ?? '');
    const [height, setHeight] = useState(
        user?.height?.toString() ?? ''
    );
    const [weight, setWeight] = useState(
        user?.weight?.toString() ?? ''
    );
    const [age, setAge] = useState(
        user?.age?.toString() ?? ''
    );
    const [gender, setGender] = useState<UpdateProfileDto['gender']>(
        user?.gender ?? undefined
    );

    const handleSave = async () => {
        if (isLoading) return;

        if (!login.trim()) {
            useToastStore.getState().addToast('Wprowadź login', 'error');
            return;
        }

        if (height && (Number(height) < 50 || Number(height) > 300)) {
            useToastStore.getState().addToast('Wprowadź prawidłowy wzrost', 'error');
            return;
        }

        if (weight && (Number(weight) <= 0 || Number(weight) > 500)) {
            useToastStore.getState().addToast('Wprowadź prawidłową wagę', 'error');
            return;
        }

        if (age && (Number(age) < 13 || Number(age) > 120)) {
            useToastStore.getState().addToast('Wprowadź prawidłowy wiek', 'error');
            return;
        }

        const data: UpdateProfileDto = {
            login: login.trim(),
            height: height ? Number(height) : undefined,
            weight: weight ? Number(weight.replace(',', '.')) : undefined,
            age: age ? Number(age) : undefined,
            gender,
        };

        try {
            await updateProfile(data).unwrap();

            useToastStore.getState().addToast(
                'Profil został zaktualizowany',
                'success'
            );
        } catch (error: any) {
            useToastStore.getState().addToast(
                error?.data?.errors?.join('\n') ??
                error?.data?.message ??
                'Błąd aktualizacji profilu',
                'error'
            );
        }
    };

    const styles = StyleSheet.create({
        container: {
            backgroundColor: colors.card,
            borderRadius: 16,
            padding: spacing.lg,
            gap: spacing.md,
        },
        input: {
            backgroundColor: colors.surfaceAlt,
            color: colors.text,
            borderRadius: 10,
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.sm,
            fontSize: typography.body,
            minWidth: 0,
        },
        label: {
            color: colors.textSecondary,
            fontSize: typography.caption,
            marginBottom: spacing.xs,
        },
        row: {
            flexDirection: 'row',
            gap: spacing.sm,
        },
        column: {
            flex: 1,
            minWidth: 0,
        },
        genderButton: {
            flex: 1,
            paddingVertical: spacing.md,
            paddingHorizontal: spacing.xs,
            borderRadius: 10,
            alignItems: 'center',
            backgroundColor: colors.surfaceAlt,
        },
        genderButtonActive: {
            backgroundColor: colors.primary,
        },
        genderText: {
            color: colors.text,
            fontSize: typography.caption,
            textAlign: 'center',
        },
        genderTextActive: {
            color: colors.white,
        },
        saveButton: {
            backgroundColor: colors.primary,
            padding: spacing.md,
            borderRadius: 10,
            alignItems: 'center',
        },
        saveButtonText: {
            color: colors.white,
            fontSize: typography.body,
            fontWeight: '600',
        },
    });

    return (
        <View style={styles.container}>
            <View>
                <Text style={styles.label}>Login</Text>
                <TextInput
                    style={styles.input}
                    value={login}
                    onChangeText={setLogin}
                    autoCapitalize="none"
                    maxLength={30}
                />
            </View>

            <View style={styles.row}>
                <View style={styles.column}>
                    <Text style={styles.label}>Wzrost (cm)</Text>
                    <TextInput
                        style={styles.input}
                        value={height}
                        onChangeText={setHeight}
                        keyboardType="numeric"
                        maxLength={3}
                    />
                </View>

                <View style={styles.column}>
                    <Text style={styles.label}>Waga (kg)</Text>
                    <TextInput
                        style={styles.input}
                        value={weight}
                        onChangeText={setWeight}
                        keyboardType="decimal-pad"
                        maxLength={5}
                    />
                </View>

                <View style={styles.column}>
                    <Text style={styles.label}>Wiek</Text>
                    <TextInput
                        style={styles.input}
                        value={age}
                        onChangeText={setAge}
                        keyboardType="numeric"
                        maxLength={3}
                    />
                </View>
            </View>

            <View>
                <Text style={styles.label}>Płeć</Text>
                <View style={styles.row}>
                    {genders.map((item) => {
                        const active = gender === item.value;

                        return (
                            <Pressable
                                key={item.value}
                                style={[
                                    styles.genderButton,
                                    active && styles.genderButtonActive,
                                ]}
                                onPress={() => setGender(item.value)}
                            >
                                <Text
                                    style={[
                                        styles.genderText,
                                        active && styles.genderTextActive,
                                    ]}
                                >
                                    {item.label}
                                </Text>
                            </Pressable>
                        );
                    })}
                </View>
            </View>

            <Pressable
                style={[styles.saveButton, isLoading && { opacity: 0.6 }]}
                onPress={handleSave}
                disabled={isLoading}
            >
                <Text style={styles.saveButtonText}>
                    {isLoading ? 'Zapisywanie...' : 'Zapisz zmiany'}
                </Text>
            </Pressable>
        </View>
    );
}
