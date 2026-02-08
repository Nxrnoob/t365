import { useState, useEffect, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Task, Priority } from '../types';
import { storage } from '../services/storage';
import { performDailyReset } from '../services/dailyReset';

export const useTasks = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [streak, setStreak] = useState(0);
    const [loading, setLoading] = useState(true);

    const loadTasks = useCallback(async () => {
        try {
            await performDailyReset();
            const loadedTasks = await storage.getTasks();
            const currentStreak = await storage.getMeta('streak') || 0;
            setTasks(loadedTasks);
            setStreak(currentStreak);
        } catch (error) {
            console.error('Failed to load tasks:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadTasks();

        // Check for reset every minute (in case app stays open across midnight)
        const interval = setInterval(() => {
            const now = new Date();
            if (now.getHours() === 0 && now.getMinutes() === 0) {
                loadTasks();
            }
        }, 60000);

        // Also check on visibility change (app coming to foreground)
        const handleVisibilityChange = () => {
            if (document.visibilityState === 'visible') {
                loadTasks();
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);

        return () => {
            clearInterval(interval);
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, [loadTasks]);

    const addTask = async (title: string, categoryId: string, priority: Priority = 'medium') => {
        const newTask: Task = {
            id: uuidv4(),
            title,
            categoryId,
            priority,
            completed: false,
            createdAt: Date.now(),
            isActive: true,
        };
        await storage.saveTask(newTask);
        setTasks(prev => [...prev, newTask]);
    };

    const toggleTask = async (id: string) => {
        const task = tasks.find(t => t.id === id);
        if (task) {
            const updatedTask = { ...task, completed: !task.completed };
            await storage.saveTask(updatedTask);
            setTasks(prev => prev.map(t => (t.id === id ? updatedTask : t)));
        }
    };

    const deleteTask = async (id: string) => {
        await storage.deleteTask(id);
        setTasks(prev => prev.filter(t => t.id !== id));
    };

    return {
        tasks,
        streak,
        loading,
        addTask,
        toggleTask,
        deleteTask,
        refreshTasks: loadTasks,
    };
};
