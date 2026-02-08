export type Priority = 'low' | 'medium' | 'high';

export interface Category {
    id: string;
    name: string;
    color: string;
    icon?: string;
}

export interface Task {
    id: string;
    title: string;
    description?: string;
    categoryId: string;
    priority: Priority;
    completed: boolean;
    createdAt: number; // timestamp
    reminderTime?: string; // ISO string or HH:mm
    isActive: boolean;
}

export interface DailyHistory {
    date: string; // YYYY-MM-DD
    completedTaskIds: string[];
    completionRate: number; // 0-100
    totalTasks: number;
}

export interface Settings {
    theme: 'light' | 'dark' | 'system';
    dailyResetTime: string; // HH:mm
    enableNotifications: boolean;
    userName?: string;
}

export interface AppState {
    tasks: Task[];
    categories: Category[];
    history: DailyHistory[];
    settings: Settings;
    lastOpenedDate: string; // YYYY-MM-DD
    streak: number;
}
