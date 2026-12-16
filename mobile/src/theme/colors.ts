export const Colors = {
    light: {
        // Main
        primary: '#398DB8',
        primaryDark: '#527F91',
        primaryLight: '#70B8D0',

        // Surfaces
        background: '#F3F9FA',
        surface: '#D5EBE8',
        surfaceAlt: '#EAF3F3',
        card: '#FFFFFF',

        // Text
        text: '#26343D',
        textSecondary: '#78929C',

        // UI
        border: '#DCE7EB',
        danger: '#C77F83',
        warning: '#D6A34A',
        success: '#7FA99B',
        white: '#FFFFFF',
    },

    dark: {
        // Main
        primary: '#70B8D0',
        primaryDark: '#527F91',
        primaryLight: '#398DB8',

        // Surfaces
        background: '#17252D',
        surface: '#263B45',
        surfaceAlt: '#304852',
        card: '#20343E',

        // Text
        text: '#EAF3F3',
        textSecondary: '#A5BBC3',

        // UI
        border: '#3B535E',
        danger: '#E39A9E',
        warning: '#D6A34A',
        success: '#91C5B1',
        white: '#FFFFFF',
    },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;