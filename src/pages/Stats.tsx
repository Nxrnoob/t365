import { useMemo } from 'react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar
} from 'recharts';
import { useHistory } from '../hooks/useHistory';
import { useTasks } from '../hooks/useTasks';
import '../styles/Stats.css';

export const Stats = () => {
    const { history, loading: historyLoading } = useHistory();
    const { tasks, loading: tasksLoading } = useTasks();

    const stats = useMemo(() => {
        const totalHistoryTasks = history.reduce((acc, day) => acc + day.totalTasks, 0);
        const totalHistoryCompleted = history.reduce((acc, day) => acc + day.completedTaskIds.length, 0);

        const todayActive = tasks.filter(t => t.isActive).length;
        const todayCompleted = tasks.filter(t => t.isActive && t.completed).length;

        const allTimeCompleted = totalHistoryCompleted + todayCompleted;
        const allTimeTotal = totalHistoryTasks + todayActive;

        const avgCompletion = history.length > 0
            ? Math.round(history.reduce((acc, day) => acc + day.completionRate, 0) / history.length)
            : 0;

        return {
            allTimeCompleted,
            allTimeTotal,
            avgCompletion,
        };
    }, [history, tasks]);

    const chartData = useMemo(() => {
        // Take last 7 days or all history if less
        return history.slice(-30).map(day => ({
            date: day.date.slice(5), // MM-DD
            rate: Math.round(day.completionRate),
            completed: day.completedTaskIds.length,
            total: day.totalTasks
        }));
    }, [history]);

    if (historyLoading || tasksLoading) {
        return <div className="loading-screen">Loading stats...</div>;
    }

    return (
        <div className="stats-container">
            <h2>Statistics</h2>

            <div className="stats-grid">
                <div className="stat-box">
                    <h3>Total Completed</h3>
                    <p className="stat-number">{stats.allTimeCompleted}</p>
                    <p className="stat-sub">Tasks</p>
                </div>
                <div className="stat-box">
                    <h3>Avg. Completion</h3>
                    <p className="stat-number">{stats.avgCompletion}%</p>
                    <p className="stat-sub">Daily</p>
                </div>
                <div className="stat-box">
                    <h3>History Length</h3>
                    <p className="stat-number">{history.length}</p>
                    <p className="stat-sub">Days</p>
                </div>
            </div>

            <div className="chart-section">
                <h3>Completion Rate (Last 30 Days)</h3>
                <div className="chart-wrapper">
                    {history.length > 0 ? (
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                                <XAxis dataKey="date" stroke="var(--color-text-secondary)" fontSize={12} />
                                <YAxis stroke="var(--color-text-secondary)" fontSize={12} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'var(--color-surface)',
                                        borderColor: 'var(--color-border)',
                                        color: 'var(--color-text-primary)'
                                    }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="rate"
                                    stroke="var(--color-primary)"
                                    strokeWidth={3}
                                    dot={{ fill: 'var(--color-primary)' }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="no-data">
                            <p>Not enough data yet. Complete tasks for a few days to see trends!</p>
                        </div>
                    )}
                </div>
            </div>

            <div className="chart-section">
                <h3>Tasks Completed vs Total</h3>
                <div className="chart-wrapper">
                    {history.length > 0 ? (
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                                <XAxis dataKey="date" stroke="var(--color-text-secondary)" fontSize={12} />
                                <YAxis stroke="var(--color-text-secondary)" fontSize={12} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'var(--color-surface)',
                                        borderColor: 'var(--color-border)',
                                        color: 'var(--color-text-primary)'
                                    }}
                                />
                                <Bar dataKey="completed" fill="var(--color-primary)" name="Completed" />
                                <Bar dataKey="total" fill="var(--color-border)" name="Total" />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="no-data">
                            <p>Start tracking to see your volume!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
