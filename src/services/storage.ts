import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type { Task, Category, DailyHistory, Settings } from '../types';

interface TaskTrackerDB extends DBSchema {
    tasks: {
        key: string;
        value: Task;
    };
    categories: {
        key: string;
        value: Category;
    };
    history: {
        key: string; // date YYYY-MM-DD
        value: DailyHistory;
    };
    settings: {
        key: string;
        value: Settings;
    };
    meta: {
        key: string;
        value: any;
    };
}

const DB_NAME = 'task-tracker-db';
const DB_VERSION = 1;

let dbPromise: Promise<IDBPDatabase<TaskTrackerDB>>;

export const initDB = () => {
    if (!dbPromise) {
        dbPromise = openDB<TaskTrackerDB>(DB_NAME, DB_VERSION, {
            upgrade(db) {
                if (!db.objectStoreNames.contains('tasks')) {
                    db.createObjectStore('tasks', { keyPath: 'id' });
                }
                if (!db.objectStoreNames.contains('categories')) {
                    db.createObjectStore('categories', { keyPath: 'id' });
                }
                if (!db.objectStoreNames.contains('history')) {
                    db.createObjectStore('history', { keyPath: 'date' });
                }
                if (!db.objectStoreNames.contains('settings')) {
                    db.createObjectStore('settings', { keyPath: 'key' }); // We'll store settings as a single object or key-value
                }
                if (!db.objectStoreNames.contains('meta')) {
                    db.createObjectStore('meta', { keyPath: 'key' });
                }
            },
        });
    }
    return dbPromise;
};

export const storage = {
    async getTasks(): Promise<Task[]> {
        const db = await initDB();
        return db.getAll('tasks');
    },

    async saveTask(task: Task): Promise<void> {
        const db = await initDB();
        await db.put('tasks', task);
    },

    async deleteTask(id: string): Promise<void> {
        const db = await initDB();
        await db.delete('tasks', id);
    },

    async getCategories(): Promise<Category[]> {
        const db = await initDB();
        return db.getAll('categories');
    },

    async saveCategory(category: Category): Promise<void> {
        const db = await initDB();
        await db.put('categories', category);
    },

    async getHistory(): Promise<DailyHistory[]> {
        const db = await initDB();
        return db.getAll('history');
    },

    async saveHistory(history: DailyHistory): Promise<void> {
        const db = await initDB();
        await db.put('history', history);
    },

    async getSettings(): Promise<Settings | undefined> {
        const db = await initDB();
        // We'll store settings under a fixed key 'app-settings' in the settings store, 
        // or we could just have one object. Let's assume the store holds the Settings object directly if we used a single key.
        // Actually, let's just store it as key 'main'.
        const result = await db.get('settings', 'main');
        return result as Settings | undefined;
    },

    async saveSettings(settings: Settings): Promise<void> {
        const db = await initDB();
        // @ts-ignore - we are storing the whole settings object with a key property injected or just using put with key
        await db.put('settings', { ...settings, key: 'main' } as any);
    },

    async getMeta(key: string): Promise<any> {
        const db = await initDB();
        const result = await db.get('meta', key);
        return result?.value;
    },

    async saveMeta(key: string, value: any): Promise<void> {
        const db = await initDB();
        await db.put('meta', { key, value });
    },
};
