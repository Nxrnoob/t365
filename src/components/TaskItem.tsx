import { Check, Trash2, Clock } from 'lucide-react';
import type { Task } from '../types';
import clsx from 'clsx';
import '../styles/Task.css';

interface TaskItemProps {
    task: Task;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export const TaskItem = ({ task, onToggle, onDelete }: TaskItemProps) => {
    return (
        <div className={clsx('task-item', { completed: task.completed })}>
            <button
                className={clsx('checkbox', { checked: task.completed })}
                onClick={() => onToggle(task.id)}
                aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
            >
                {task.completed && <Check size={16} />}
            </button>

            <div className="task-content">
                <span className="task-title">{task.title}</span>
                {task.description && <p className="task-desc">{task.description}</p>}
                <div className="task-meta">
                    <span className={clsx('priority-badge', task.priority)}>
                        {task.priority}
                    </span>
                    {task.reminderTime && (
                        <span className="reminder-badge">
                            <Clock size={12} />
                            {task.reminderTime}
                        </span>
                    )}
                </div>
            </div>

            <button
                className="delete-btn"
                onClick={() => onDelete(task.id)}
                aria-label="Delete task"
            >
                <Trash2 size={18} />
            </button>
        </div>
    );
};
