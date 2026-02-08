import { useState } from 'react';
import { X } from 'lucide-react';
import type { Priority } from '../types';
import '../styles/Modal.css';

interface AddTaskModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (title: string, categoryId: string, priority: Priority) => void;
}

export const AddTaskModal = ({ isOpen, onClose, onSave }: AddTaskModalProps) => {
    const [title, setTitle] = useState('');
    const [priority, setPriority] = useState<Priority>('medium');
    // const [categoryId, setCategoryId] = useState('default'); // Placeholder - removed for now

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;

        onSave(title, 'default', priority);
        setTitle('');
        setPriority('medium');
        onClose();
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h3>Add New Task</h3>
                    <button onClick={onClose} className="close-btn">
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="task-title">Task Name</label>
                        <input
                            id="task-title"
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="What do you need to do?"
                            autoFocus
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="task-priority">Priority</label>
                        <select
                            id="task-priority"
                            value={priority}
                            onChange={(e) => setPriority(e.target.value as Priority)}
                        >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>

                    <div className="modal-actions">
                        <button type="button" onClick={onClose} className="btn">Cancel</button>
                        <button type="submit" className="btn btn-primary">Save Task</button>
                    </div>
                </form>
            </div>
        </div>
    );
};
