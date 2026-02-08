import { useState, useMemo } from 'react';
import {
    format, startOfMonth, endOfMonth, startOfWeek, endOfWeek,
    eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths
} from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useHistory } from '../hooks/useHistory';
import clsx from 'clsx';
import '../styles/Calendar.css';

export const Calendar = () => {
    const { history, loading } = useHistory();
    const [currentDate, setCurrentDate] = useState(new Date());

    const calendarDays = useMemo(() => {
        const monthStart = startOfMonth(currentDate);
        const monthEnd = endOfMonth(monthStart);
        const startDate = startOfWeek(monthStart);
        const endDate = endOfWeek(monthEnd);

        return eachDayOfInterval({ start: startDate, end: endDate });
    }, [currentDate]);

    const getDayStatus = (date: Date) => {
        const dateStr = format(date, 'yyyy-MM-dd');
        const historyDay = history.find(h => h.date === dateStr);

        if (!historyDay) return 'empty';
        if (historyDay.completionRate === 100) return 'complete';
        if (historyDay.completionRate > 0) return 'partial';
        return 'missed';
    };

    const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
    const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

    if (loading) return <div className="loading-screen">Loading calendar...</div>;

    return (
        <div className="calendar-container">
            <div className="calendar-header">
                <h2>{format(currentDate, 'MMMM yyyy')}</h2>
                <div className="calendar-nav">
                    <button onClick={prevMonth} aria-label="Previous month">
                        <ChevronLeft size={24} />
                    </button>
                    <button onClick={nextMonth} aria-label="Next month">
                        <ChevronRight size={24} />
                    </button>
                </div>
            </div>

            <div className="calendar-grid">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="calendar-day-header">{day}</div>
                ))}

                {calendarDays.map(day => {
                    const status = getDayStatus(day);
                    const isCurrentMonth = isSameMonth(day, currentDate);
                    const isToday = isSameDay(day, new Date());

                    return (
                        <div
                            key={day.toISOString()}
                            className={clsx('calendar-day', status, {
                                'outside-month': !isCurrentMonth,
                                'today': isToday
                            })}
                        >
                            <span className="day-number">{format(day, 'd')}</span>
                            {status !== 'empty' && (
                                <div className="status-dot"></div>
                            )}
                        </div>
                    );
                })}
            </div>

            <div className="calendar-legend">
                <div className="legend-item">
                    <span className="dot complete"></span> Complete
                </div>
                <div className="legend-item">
                    <span className="dot partial"></span> Partial
                </div>
                <div className="legend-item">
                    <span className="dot missed"></span> Missed
                </div>
            </div>
        </div>
    );
};
