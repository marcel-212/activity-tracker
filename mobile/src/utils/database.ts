
import * as SQLite from 'expo-sqlite';

export const database = SQLite.openDatabaseSync('activity.db');

export interface SavedGpsPoint {
    id: number;
    latitude: number;
    longitude: number;
    accuracy: number | null;
    timestamp: string;
}

export interface SavedActivity {
    id: number;
    type: string;
    start_time: string;
    end_time: string | null;
    duration: number;
    elapsed_seconds: number;
    distance: number;
    status: 'active' | 'paused' | 'pending' | 'finished';
    active_since: string | null;
}

export async function initializeDatabase() {
    await database.execAsync(`
        CREATE TABLE IF NOT EXISTS activities (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            type TEXT NOT NULL,
            start_time TEXT NOT NULL,
            end_time TEXT,
            duration INTEGER NOT NULL DEFAULT 0,
            elapsed_seconds INTEGER NOT NULL DEFAULT 0,
            distance REAL NOT NULL DEFAULT 0,
            status TEXT NOT NULL DEFAULT 'active',
            active_since TEXT
        );

        CREATE TABLE IF NOT EXISTS gps_points (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            activity_id INTEGER NOT NULL,
            latitude REAL NOT NULL,
            longitude REAL NOT NULL,
            accuracy REAL,
            timestamp TEXT NOT NULL,
            FOREIGN KEY (activity_id) REFERENCES activities(id)
        );

        CREATE TABLE IF NOT EXISTS active_activity (
            id INTEGER PRIMARY KEY CHECK (id = 1),
            activity_id INTEGER NOT NULL,
            FOREIGN KEY (activity_id) REFERENCES activities(id)
        );
    `);
}

export async function createActivity(type: string): Promise<number> {
    const result = await database.runAsync(
        `INSERT INTO activities (type, start_time, status, active_since)
         VALUES (?, ?, 'active', ?)`,
        type,
        new Date().toISOString(),
        new Date().toISOString()
    );

    return result.lastInsertRowId;
}

export async function updateActivityStatus(
    activityId: number,
    status: 'active' | 'paused' | 'pending' | 'finished',
    elapsedSeconds: number
) {
    await database.runAsync(
        `UPDATE activities
         SET status = ?,
             elapsed_seconds = ?,
             duration = ?,
             active_since = ?
         WHERE id = ?`,
        status,
        elapsedSeconds,
        elapsedSeconds,
        status === 'active' ? new Date().toISOString() : null,
        activityId
    );
}

export async function finishActivity(id: number, duration: number) {
    await database.runAsync(
        `UPDATE activities
         SET status = 'pending',
             end_time = ?,
             duration = ?,
             elapsed_seconds = ?,
             active_since = NULL
         WHERE id = ?`,
        new Date().toISOString(),
        duration,
        duration,
        id
    );
}

export async function saveActivity(id: number) {
    await database.runAsync(
        `UPDATE activities
         SET status = 'finished'
         WHERE id = ? AND status = 'pending'`,
        id
    );
}

export async function discardActivity(id: number) {
    await database.runAsync(
        'DELETE FROM gps_points WHERE activity_id = ?',
        id
    );

    await database.runAsync(
        'DELETE FROM activities WHERE id = ? AND status = ?',
        id,
        'pending'
    );
}

export async function getPendingActivity(): Promise<SavedActivity | null> {
    return database.getFirstAsync<SavedActivity>(
        `SELECT * FROM activities
         WHERE status = 'pending'
         ORDER BY end_time DESC
         LIMIT 1`
    );
}

export async function setActiveActivity(activityId: number) {
    await database.runAsync(
        `INSERT OR REPLACE INTO active_activity (id, activity_id)
         VALUES (1, ?)`,
        activityId
    );
}

export async function getActiveActivityId(): Promise<number | null> {
    const result = await database.getFirstAsync<{ activity_id: number }>(
        'SELECT activity_id FROM active_activity WHERE id = 1'
    );

    return result?.activity_id ?? null;
}

export async function clearActiveActivity() {
    await database.runAsync(
        'DELETE FROM active_activity WHERE id = 1'
    );
}

export async function getActivityPoints(
    activityId: number
): Promise<SavedGpsPoint[]> {
    return database.getAllAsync<SavedGpsPoint>(
        `SELECT id, latitude, longitude, accuracy, timestamp
         FROM gps_points
         WHERE activity_id = ?
         ORDER BY timestamp ASC`,
        activityId
    );
}

export async function getActivity(
    activityId: number
): Promise<SavedActivity | null> {
    return database.getFirstAsync<SavedActivity>(
        'SELECT * FROM activities WHERE id = ?',
        activityId
    );
}
