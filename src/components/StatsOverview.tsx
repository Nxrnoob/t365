import { format } from 'date-fns';
import { Flame, CheckCircle } from 'lucide-react';
import type { Task } from '../types';
import '../styles/StatsOverview.css';

interface StatsOverviewProps {
    tasks: Task[];
    streak: number;
}

export const StatsOverview = ({ tasks, streak }: StatsOverviewProps) => {
    const today = format(new Date(), 'EEEE, MMM d, yyyy');

    const activeTasks = tasks.filter(t => t.isActive);
    const completedTasks = activeTasks.filter(t => t.completed);
    const completionRate = activeTasks.length > 0
        ? Math.round((completedTasks.length / activeTasks.length) * 100)
        : 0;

    return (
        <div className="stats-header">
            <div className="date-section">
                <h2>{today}</h2>
                <p>Make today count!</p>
            </div>

            <div className="stats-cards">
                <div className="stat-card streak-card">
                    <div className="stat-icon">
                        <Flame size={24} />
                    </div>
                    <div className="stat-info">
                        <span className="stat-value">{streak}</span>
                        <span className="stat-label">Day Streak</span>
                    </div>
                </div>

                <div className="stat-card progress-card">
                    <div className="stat-icon">
                        <CheckCircle size={24} />
                    </div>
                    <div className="stat-info">
                        <span className="stat-value">{completionRate}%</span>
                        <span className="stat-label">Completed</span>
                    </div>
                    <div className="progress-ring" style={{ '--progress': `${completionRate}%` } as any}></div>
                </div>
            </div>
        </div>
    );
};
