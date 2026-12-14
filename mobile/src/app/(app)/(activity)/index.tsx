
import { useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import * as Location from 'expo-location';

import ActivityTypeSelector from './components/ActivityTypeSelector';
import ActivityControls from './components/ActivityControls';
import { type ActivityType } from './constants';
import ViewContainer from '@/components/ViewContainer';
import GpsDataTable, { type GpsPoint } from './components/GpsDataTable';

export default function ActivityScreen() {
    const [selectedType, setSelectedType] = useState<ActivityType>('running');
    const [isActive, setIsActive] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [points, setPoints] = useState<GpsPoint[]>([]);

    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const isRunningRef = useRef(false);

    const getLocation = async () => {
        try {
            const location = await Location.getCurrentPositionAsync({
                accuracy: Location.Accuracy.High,
            });

            setPoints(prev => [
                ...prev,
                {
                    id: prev.length + 1,
                    latitude: location.coords.latitude,
                    longitude: location.coords.longitude,
                    accuracy: location.coords.accuracy,
                    timestamp: new Date(location.timestamp).toISOString(),
                },
            ]);
        } catch (error) {
            console.error('Błąd pobierania GPS:', error);
        }
    };

    const scheduleNextLocation = async () => {
        await getLocation();

        if (isRunningRef.current) {
            timeoutRef.current = setTimeout(scheduleNextLocation, 5000);
        }
    };

    const startActivity = async () => {
        const { status } = await Location.requestForegroundPermissionsAsync();

        if (status !== 'granted') {
            Alert.alert('Brak dostępu', 'Zezwól aplikacji na korzystanie z lokalizacji.');
            return;
        }

        setPoints([]);
        setIsActive(true);
        setIsPaused(false);
        isRunningRef.current = true;

        await scheduleNextLocation();
    };

    const pauseActivity = () => {
        isRunningRef.current = false;

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }

        setIsPaused(true);
    };

    const resumeActivity = () => {
        isRunningRef.current = true;
        setIsPaused(false);
        scheduleNextLocation();
    };

    const stopActivity = () => {
        isRunningRef.current = false;

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }

        setIsActive(false);
        setIsPaused(false);
    };

    useEffect(() => {
        return () => {
            isRunningRef.current = false;

            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return (
        <ViewContainer>
            <ActivityTypeSelector
                selectedType={selectedType}
                onSelect={setSelectedType}
                disabled={isActive}
            />

            <GpsDataTable points={points} />

            <ActivityControls
                isActive={isActive}
                isPaused={isPaused}
                onStart={startActivity}
                onPause={pauseActivity}
                onResume={resumeActivity}
                onStop={stopActivity}
            />
        </ViewContainer>
    );
}
