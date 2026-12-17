
import { useEffect, useRef, useState } from 'react';
import { Alert, AppState } from 'react-native';
import * as Location from 'expo-location';
import { LOCATION_TASK_NAME } from '@/tasks/location-task';
import { useCreateActivityMutation } from '@/api/endpoints/activity.api';

import ActivityTypeSelector from '../../../components/activity/ActivityTypeSelector';
import ActivityControls from '../../../components/activity/ActivityControls';
import { GpsPoint} from '../../../utils/activity/types';
import ViewContainer from '@/components/misc/ViewContainer';
import ActivityStats from '../../../components/activity/ActivityStats';
import ActivitySaveModal from '../../../components/activity/ActivitySaveModal';
import { ActivityType } from '../../../utils/activity/constants';

import { calculateActivityStats } from '../../../utils/activity/calculateActivityStats';

import {
    initializeDatabase,
    createActivity,
    finishActivity,
    setActiveActivity,
    clearActiveActivity,
    getActiveActivityId,
    getActivityPoints,
    updateActivityStatus,
    getActivity,
    getPendingActivity,
    saveActivity,
    discardActivity,
} from '@/utils/database';
import ActivityMap from '../../../components/activity/ActivityMap';
import { useToastStore } from '@/zustand/toast.store';

export default function ActivityScreen() {
    const [selectedType, setSelectedType] = useState<ActivityType>('running');
    const [isActive, setIsActive] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [recordedType, setRecordedType] = useState<ActivityType | null>(null);

    const [isSaveModalVisible, setIsSaveModalVisible] = useState(false);
    const [pendingActivityId, setPendingActivityId] = useState<number | null>(null);

    const [pendingStartTime, setPendingStartTime] = useState<string>('');
    const [pendingEndTime, setPendingEndTime] = useState<string>('');

    const [currentLocation, setCurrentLocation] = useState<Location.LocationObjectCoords | null>(null);
    const [points, setPoints] = useState<GpsPoint[]>([]);

    const [duration, setDuration] = useState(0);
    const durationRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const startTimeRef = useRef<number | null>(null);

    const isRunningRef = useRef(false);
    const activityIdRef = useRef<number | null>(null);
    const elapsedBeforeStartRef = useRef(0);

    const [createActivityApi, { isLoading: isSaving }] = useCreateActivityMutation();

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

        setRecordedType(selectedType);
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
            const finishedId = activityIdRef.current;

            await finishActivity(finishedId, finalDuration);
            await clearActiveActivity();

            const finishedActivity = await getActivity(finishedId);
            const finishedPoints = await getActivityPoints(finishedId);

            setPoints(finishedPoints);

            if (finishedActivity) {
                setPendingStartTime(finishedActivity.start_time);
                setPendingEndTime(finishedActivity.end_time ?? new Date().toISOString());
                setRecordedType(finishedActivity.type as ActivityType);
            }

            setPendingActivityId(finishedId);
            setIsSaveModalVisible(true);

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

    const handleSaveActivity = async () => {
        if (pendingActivityId === null) return;

        try {
            const stats = calculateActivityStats(
                points,
                duration,
                recordedType ?? selectedType
            );

            await createActivityApi({
                type: recordedType ?? selectedType,
                startTime: pendingStartTime,
                endTime: pendingEndTime,
                duration,
                distance: stats.distance,
                averageSpeed: stats.averageSpeed,
                calories: Math.round(stats.calories),
            }).unwrap();

            await saveActivity(pendingActivityId);

            useToastStore.getState().addToast('Zapisano aktywność', 'success');

            setPoints([]);
            setDuration(0);
            setRecordedType(null);
            setCurrentLocation(null);
            setPendingActivityId(null);
            setIsSaveModalVisible(false);

            setPendingActivityId(null);
            setIsSaveModalVisible(false);
        } catch (error: any) {
            useToastStore.getState().addToast(error?.data?.message ?? 'Błąd zapisu', 'error');
        }
    };

    const handleDiscardActivity = async () => {
        if (pendingActivityId === null) return;

        await discardActivity(pendingActivityId);

        setPendingActivityId(null);
        setIsSaveModalVisible(false);
        setPoints([]);
        setDuration(0);
        setRecordedType(null);
    };

    useEffect(() => {
        const restoreActivity = async () => {
            await initializeDatabase();

            //sprawdznie czy isnieje czekająca na zapis aktywność
            // Sprawdzenie, czy istnieje aktywność oczekująca na zapis
            const pendingActivity = await getPendingActivity();

            if (pendingActivity) {
                const pendingPoints = await getActivityPoints(pendingActivity.id);

                setPoints(pendingPoints);
                setDuration(pendingActivity.duration);
                setRecordedType(pendingActivity.type as ActivityType);
                setPendingStartTime(pendingActivity.start_time);
                setPendingEndTime(pendingActivity.end_time ?? '');

                setPendingActivityId(pendingActivity.id);
                setIsSaveModalVisible(true);
            }

            const activityId = await getActiveActivityId();

            if (activityId === null) return;

            const activity = await getActivity(activityId);

            if (!activity || activity.status === 'finished') return;

            const savedPoints = await getActivityPoints(activityId);

            activityIdRef.current = activityId;

            setPoints(savedPoints);
            setSelectedType(activity.type as ActivityType);
            setRecordedType(activity.type as ActivityType);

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
        let subscription: Location.LocationSubscription | null = null;
        let mounted = true;

        const trackCurrentLocation = async () => {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if(status !== 'granted' || !mounted) return;

            try{
                const lastKnown = await Location.getLastKnownPositionAsync();
                if(lastKnown && mounted) {
                    setCurrentLocation(lastKnown.coords);
                }

                const current = await Location.getCurrentPositionAsync({
                    accuracy: Location.Accuracy.High
                });

                if(mounted) {
                    setCurrentLocation(current.coords);
                }

                subscription = await Location.watchPositionAsync(
                    {
                        accuracy: Location.Accuracy.High,
                        timeInterval: 3000,
                        distanceInterval: 5
                    },
                    location => {
                        setCurrentLocation(location.coords)
                    }
                );
            } catch (error) {
                console.error('Błąd lokalizacji: ', error);
            }
        };

        trackCurrentLocation();

        return () => {
            mounted = false;
            subscription?.remove();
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

    const modalStats = calculateActivityStats(
        points,
        duration,
        recordedType ?? selectedType
    );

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
                activityType={recordedType ?? selectedType}
            />

            <ActivityMap
                points={points}
                currentLocation={currentLocation}
            />

            <ActivityControls
                isActive={isActive}
                isPaused={isPaused}
                onStart={startActivity}
                onPause={pauseActivity}
                onResume={resumeActivity}
                onStop={stopActivity}
            />

            <ActivitySaveModal
                visible={isSaveModalVisible}
                onSave={handleSaveActivity}
                onDiscard={handleDiscardActivity}
                startTime={pendingStartTime}
                endTime={pendingEndTime}
                duration={duration}
                distance={modalStats.distance}
                averageSpeed={modalStats.averageSpeed}
                calories={modalStats.calories}
            />
        </ViewContainer>
    );
}
