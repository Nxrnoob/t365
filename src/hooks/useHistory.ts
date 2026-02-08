import { useState, useEffect } from 'react';
import { storage } from '../services/storage';
import type { DailyHistory } from '../types';

export const useHistory = () => {
    const [history, setHistory] = useState<DailyHistory[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadHistory = async () => {
            try {
                const data = await storage.getHistory();
                // Sort by date ascending
                const sorted = data.sort((a, b) => a.date.localeCompare(b.date));
                setHistory(sorted);
            } catch (error) {
                console.error('Failed to load history:', error);
            } finally {
                setLoading(false);
            }
        };

        loadHistory();
    }, []);

    return { history, loading };
};
