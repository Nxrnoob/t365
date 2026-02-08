import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useTasks } from '../hooks/useTasks';
import { StatsOverview } from '../components/StatsOverview';
import { TaskList } from '../components/TaskList';
import { AddTaskModal } from '../components/AddTaskModal';
import '../styles/Home.css';

export const Home = () => {
    const { tasks, streak, loading, addTask, toggleTask, deleteTask } = useTasks();
    const [isModalOpen, setIsModalOpen] = useState(false);

    if (loading) {
        return <div className="loading-screen">Loading...</div>;
    }

    // Sort tasks: Incomplete first, then by priority, then by creation time
    const sortedTasks = [...tasks].sort((a, b) => {
        if (a.completed === b.completed) {
            // If both completed or both incomplete, sort by priority
            const priorityOrder = { high: 0, medium: 1, low: 2 };
            if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
                return priorityOrder[a.priority] - priorityOrder[b.priority];
            }
            return b.createdAt - a.createdAt;
        }
        // Incomplete first
        return a.completed ? 1 : -1;
    });

    return (
        <div className="home-container">
            <StatsOverview tasks={tasks} streak={streak} />

            <div className="tasks-section">
                <div className="section-header">
                    <h3>Today's Tasks</h3>
                </div>

                <TaskList
                    tasks={sortedTasks}
                    onToggle={toggleTask}
                    onDelete={deleteTask}
                />
            </div>

            <button
                className="fab-btn"
                onClick={() => setIsModalOpen(true)}
                aria-label="Add new task"
            >
                <Plus size={24} />
            </button>

            <AddTaskModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={addTask}
            />
        </div>
    );
};
