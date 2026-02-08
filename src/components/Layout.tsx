import { Outlet, NavLink } from 'react-router-dom';
import { Home, BarChart2, Calendar, Settings } from 'lucide-react';
import '../styles/Layout.css';

export const Layout = () => {
    return (
        <div className="app-layout">
            <main className="main-content">
                <Outlet />
            </main>

            <nav className="bottom-nav">
                <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <Home size={24} />
                    <span>Home</span>
                </NavLink>
                <NavLink to="/stats" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <BarChart2 size={24} />
                    <span>Stats</span>
                </NavLink>
                <NavLink to="/calendar" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <Calendar size={24} />
                    <span>Calendar</span>
                </NavLink>
                <NavLink to="/settings" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <Settings size={24} />
                    <span>Settings</span>
                </NavLink>
            </nav>
        </div>
    );
};
