import { format, subDays, differenceInCalendarDays, parseISO } from 'date-fns';
import { storage } from './storage';
import type { Task, DailyHistory } from '../types';

export const performDailyReset = async (): Promise<void> => {
    const today = format(new Date(), 'yyyy-MM-dd');
    const lastOpened = await storage.getMeta('lastOpenedDate');

    if (!lastOpened) {
        // First run
        await storage.saveMeta('lastOpenedDate', today);
        await storage.saveMeta('streak', 0);
        return;
    }

    if (lastOpened === today) {
        // Already opened today, no reset needed
        return;
    }

    const tasks = await storage.getTasks();
    const lastOpenedDateObj = parseISO(lastOpened);
    const todayDateObj = parseISO(today);
    const daysDiff = differenceInCalendarDays(todayDateObj, lastOpenedDateObj);

    // Archive the last opened day
    // We assume the current state of tasks reflects what was done on 'lastOpened'
    // (since the user hasn't opened the app since then)
    await archiveDay(lastOpened, tasks);

    // If more than 1 day passed, fill in the gaps with empty history
    for (let i = 1; i < daysDiff; i++) {
        const missingDay = format(subDays(todayDateObj, daysDiff - i), 'yyyy-MM-dd');
        await archiveDay(missingDay, [], true); // Empty tasks for missing days
    }

    // Reset tasks for the new day
    const resetTasks = tasks.map(t => ({
        ...t,
        completed: false,
    }));

    for (const task of resetTasks) {
        await storage.saveTask(task);
    }

    // Update Streak
    // Simple logic: If all active tasks were completed on lastOpened, increment streak.
    // Otherwise, reset to 0.
    // NOTE: This is a strict streak. We might want a "goal" based streak later.
    const activeTasks = tasks.filter(t => t.isActive);
    const completedTasks = activeTasks.filter(t => t.completed);
    const allCompleted = activeTasks.length > 0 && activeTasks.length === completedTasks.length;

    let currentStreak = (await storage.getMeta('streak')) || 0;

    if (daysDiff === 1 && allCompleted) {
        currentStreak += 1;
    } else if (daysDiff > 1) {
        // Missed days
        currentStreak = 0;
    } else if (!allCompleted) {
        // Yesterday not fully completed
        currentStreak = 0;
    }

    await storage.saveMeta('streak', currentStreak);
    await storage.saveMeta('lastOpenedDate', today);
};

const archiveDay = async (date: string, tasks: Task[], isEmpty: boolean = false) => {
    if (isEmpty) {
        const history: DailyHistory = {
            date,
            completedTaskIds: [],
            completionRate: 0,
            totalTasks: 0,
        };
        await storage.saveHistory(history);
        return;
    }

    const activeTasks = tasks.filter(t => t.isActive);
    const completedTasks = activeTasks.filter(t => t.completed);

    const history: DailyHistory = {
        date,
        completedTaskIds: completedTasks.map(t => t.id),
        completionRate: activeTasks.length > 0 ? (completedTasks.length / activeTasks.length) * 100 : 0,
        totalTasks: activeTasks.length,
    };

    await storage.saveHistory(history);
};
