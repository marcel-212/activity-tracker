
import { useEffect, useRef, useState } from 'react';
import { Alert, AppState } from 'react-native';
import * as Location from 'expo-location';
import { LOCATION_TASK_NAME } from '@/tasks/location-task';

import ActivityTypeSelector from './components/ActivityTypeSelector';
import ActivityControls from './components/ActivityControls';
import { GpsPoint, type ActivityType } from './constants';
import ViewContainer from '@/components/ViewContainer';
import ActivityStats from './components/ActivityStats';

import {
    initializeDatabase,
    createActivity,
    finishActivity,
    setActiveActivity,
    clearActiveActivity,
    getActiveActivityId,
    getActivityPoints,
    updateActivityStatus,
    getActivity
} from '@/utils/database';
import ActivityMap from './components/ActivityMap';

export default function ActivityScreen() {
    const [selectedType, setSelectedType] = useState<ActivityType>('running');
    const [isActive, setIsActive] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [points, setPoints] = useState<GpsPoint[]>([]);

    const [duration, setDuration] = useState(0);
    const durationRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const startTimeRef = useRef<number | null>(null);

    const isRunningRef = useRef(false);
    const activityIdRef = useRef<number | null>(null);
    const elapsedBeforeStartRef = useRef(0);

    const startGpsTracking = async () => {
        await Location.startLocationUpdatesAsync(LOCATION_TASK_NAME, {
            accuracy: Location.Accuracy.High,
            timeInterval: 5000,
            distanceInterval: 1,
            foregroundService: {
                notificationTitle: 'Rejestrowanie aktywności',
                notificationBody: 'Aplikacja zapisuje Twoją trasę GPS.',
            },
        });
    };

    const stopGpsTracking = async () => {
        const isTracking = await Location.hasStartedLocationUpdatesAsync(
            LOCATION_TASK_NAME
        );

        if (isTracking) {
            await Location.stopLocationUpdatesAsync(LOCATION_TASK_NAME);
        }
    };

    const startActivity = async () => {
        const { status: foregroundStatus } = await Location.requestForegroundPermissionsAsync();

        if (foregroundStatus !== 'granted') {
            Alert.alert('Brak dostępu', 'Zezwól aplikacji na korzystanie z lokalizacji.');
            return;
        }

        const { status: backgroundStatus } = await Location.requestBackgroundPermissionsAsync();

        if (backgroundStatus !== 'granted') {
            Alert.alert(
                'Brak dostępu',
                'Zezwól aplikacji na korzystanie z lokalizacji w tle.'
            );
            return;
        }

        await initializeDatabase();

        const activityId = await createActivity(selectedType);
        activityIdRef.current = activityId;

        await setActiveActivity(activityId);

        setPoints([]);
        setDuration(0);
        elapsedBeforeStartRef.current = 0;
        setIsActive(true);
        setIsPaused(false);
        isRunningRef.current = true;

        startTimer();

        await startGpsTracking();
    };

    const pauseActivity = async () => {
        if (startTimeRef.current !== null) {
            elapsedBeforeStartRef.current += Math.floor(
                (Date.now() - startTimeRef.current) / 1000
            );
        }

        startTimeRef.current = null;

        await stopGpsTracking();
        stopTimer();

        if (activityIdRef.current !== null) {
            await updateActivityStatus(
                activityIdRef.current,
                'paused',
                elapsedBeforeStartRef.current
            );
        }

        setDuration(elapsedBeforeStartRef.current);
        setIsPaused(true);
    };

    const resumeActivity = async () => {
        isRunningRef.current = true;
        setIsPaused(false);

        if (activityIdRef.current !== null) {
            await updateActivityStatus(
                activityIdRef.current,
                'active',
                elapsedBeforeStartRef.current
            );
        }

        startTimer();
        await startGpsTracking();
    };

    const stopActivity = async () => {
        isRunningRef.current = false;

        const finalDuration = startTimeRef.current !== null
            ? elapsedBeforeStartRef.current +
            Math.floor((Date.now() - startTimeRef.current) / 1000)
            : elapsedBeforeStartRef.current;

        startTimeRef.current = null;

        await stopGpsTracking();
        stopTimer();

        if (activityIdRef.current !== null) {
            await finishActivity(activityIdRef.current, finalDuration);
            await clearActiveActivity();
            activityIdRef.current = null;
        }

        setDuration(finalDuration);
        setIsActive(false);
        setIsPaused(false);
    };

    const startTimer = () => {
        startTimeRef.current = Date.now();

        durationRef.current = setInterval(() => {
            if (startTimeRef.current !== null) {
                setDuration(
                    elapsedBeforeStartRef.current +
                    Math.floor((Date.now() - startTimeRef.current) / 1000)
                );
            }
        }, 1000);
    };

    const stopTimer = () => {
        if(durationRef.current){
            clearInterval(durationRef.current);
            durationRef.current = null;
        }
    };

    useEffect(() => {
        const restoreActivity = async () => {
            await initializeDatabase();

            const activityId = await getActiveActivityId();

            if (activityId === null) return;

            const activity = await getActivity(activityId);

            if (!activity || activity.status === 'finished') return;

            const savedPoints = await getActivityPoints(activityId);

            activityIdRef.current = activityId;

            setPoints(savedPoints);
            setSelectedType(activity.type as ActivityType);

            elapsedBeforeStartRef.current = activity.elapsed_seconds;

            if (activity.status === 'active' && activity.active_since) {
                const elapsedSinceStart = Math.floor(
                    (Date.now() - new Date(activity.active_since).getTime()) / 1000
                );

                elapsedBeforeStartRef.current += Math.max(0, elapsedSinceStart);

                setDuration(elapsedBeforeStartRef.current);
                setIsActive(true);
                setIsPaused(false);

                startTimer();

                const hasTracking = await Location.hasStartedLocationUpdatesAsync(
                    LOCATION_TASK_NAME
                );

                if (!hasTracking) {
                    await startGpsTracking();
                }
            } else {
                setDuration(activity.elapsed_seconds);
                setIsActive(true);
                setIsPaused(true);
            }
        };

        const subscription = AppState.addEventListener('change', async (state) => {
            if (state !== 'active' || activityIdRef.current === null) return;

            const savedPoints = await getActivityPoints(activityIdRef.current);
            setPoints(savedPoints);
        });

        const pointsInterval = setInterval(async () => {
            if (AppState.currentState !== 'active' || activityIdRef.current === null) return;

            const savedPoints = await getActivityPoints(activityIdRef.current);
            setPoints(savedPoints);
        }, 5000);

        restoreActivity();

        return () => {
            subscription.remove();
            clearInterval(pointsInterval);
        }
    }, []);

    useEffect(() => {
        return () => {
            isRunningRef.current = false;

            if (durationRef.current) {
                clearInterval(durationRef.current);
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

            <ActivityStats 
                points={points}
                duration={duration}
                activityType={selectedType}
            />

            <ActivityMap points={points}/>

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
