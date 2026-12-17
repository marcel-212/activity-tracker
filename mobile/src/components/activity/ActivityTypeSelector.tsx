import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { ACTIVITY_TYPES, type ActivityType } from '../../utils/activity/constants';
import { useTheme } from '@/hooks/use-theme';
import { spacing } from '@/theme/spacing';
import { radius } from '@/theme/radius';
import { typography } from '@/theme/typography';

interface Props {
    selectedType: ActivityType;
    onSelect: (type: ActivityType) => void;
    disabled: boolean;
}

export default function ActivityTypeSelector({
    selectedType,
    onSelect,
    disabled
}: Props) {
    const colors = useTheme();

    const styles = StyleSheet.create({
        container: {
            flexDirection: 'row',
            gap: spacing.sm,
        },
        button: {
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: spacing.md,
            borderRadius: radius.md,
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.card,
            gap: spacing.xs,
        },
        selectedButton: {
            backgroundColor: colors.primary,
            borderColor: colors.primary,
        },
        label: {
            color: colors.textSecondary,
            fontSize: typography.caption,
            fontWeight: '600',
        },
        selectedLabel: {
            color: colors.white,
        },
    });

    return (
        <View style={styles.container}>
            {ACTIVITY_TYPES.map((activity) => {
                const isSelected = selectedType === activity.value;

                return (
                    <Pressable
                        key={activity.value}
                        disabled={disabled}
                        onPress={() => onSelect(activity.value)}
                        style={({ pressed }) => [
                            styles.button,
                            isSelected && styles.selectedButton,
                            pressed && { opacity: 0.75 },
                            disabled && { opacity: 0.5 }
                        ]}
                    >
                        <Ionicons
                            name={activity.icon}
                            size={24}
                            color={isSelected ? colors.white : colors.text}
                        />

                        <Text
                            style={[
                                styles.label,
                                isSelected && styles.selectedLabel,
                            ]}
                        >
                            {activity.label}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );
}