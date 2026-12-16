export const ACTIVITY_TYPES = [
    {
        value: 'running',
        label: 'Bieg',
        icon: 'walk-outline',
    },
    {
        value: 'walking',
        label: 'Marsz',
        icon: 'footsteps-outline',
    },
    {
        value: 'cycling',
        label: 'Rower',
        icon: 'bicycle-outline',
    },
    {
        value: 'swimming',
        label: 'Pływanie',
        icon: 'water-outline',
    },
] as const;

export type ActivityType = typeof ACTIVITY_TYPES[number]['value'];

export interface GpsPoint {
    id: number;
    latitude: number;
    longitude: number;
    accuracy: number | null;
    timestamp: string;
}
