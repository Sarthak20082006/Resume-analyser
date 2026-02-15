/**
 * Navbar.jsx - Top Navigation Bar
 * Sticky glassy navbar with app title, pill-style nav links, and theme toggle.
 */

import { Link, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const navLinks = [
        { path: '/', label: 'Upload', icon: '📄' },
        { path: '/history', label: 'History', icon: '📊' },
    ];

    return (
        <nav
            className="sticky top-0 z-50"
            style={{
                background: 'var(--glass-bg)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                borderBottom: '1px solid var(--border-color)',
                padding: '0 24px',
            }}
        >
            <div
                className="max-w-7xl mx-auto flex items-center justify-between"
                style={{ height: '68px' }}
            >
                {/* Logo / App Name */}
                <Link to="/" className="flex items-center gap-3 no-underline group">
                    <div
                        className="gradient-bg flex items-center justify-center"
                        style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '12px',
                            fontSize: '20px',
                            boxShadow: '0 4px 15px rgba(99, 102, 241, 0.3)',
                            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                        }}
                    >
                        🧠
                    </div>
                    <span
                        className="font-bold text-lg hidden sm:block"
                        style={{
                            color: 'var(--text-primary)',
                            letterSpacing: '-0.02em',
                            transition: 'color 0.2s ease',
                        }}
                    >
                        Resume<span style={{ color: 'var(--accent-primary)' }}>AI</span>
                    </span>
                </Link>

                {/* Navigation Links — wrapped in a pill container */}
                <div className="flex items-center gap-3">
                    <div
                        className="flex items-center gap-1"
                        style={{
                            background: 'var(--bg-card)',
                            border: '1px solid var(--border-color)',
                            borderRadius: '14px',
                            padding: '4px',
                        }}
                    >
                        {navLinks.map(({ path, label, icon }) => (
                            <Link
                                key={path}
                                to={path}
                                className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold no-underline transition-all duration-250"
                                style={{
                                    borderRadius: '10px',
                                    background: isActive(path) ? 'var(--accent-primary)' : 'transparent',
                                    color: isActive(path) ? '#ffffff' : 'var(--text-secondary)',
                                    boxShadow: isActive(path) ? '0 2px 10px rgba(99, 102, 241, 0.4)' : 'none',
                                }}
                            >
                                <span style={{ fontSize: '14px' }}>{icon}</span>
                                <span>{label}</span>
                            </Link>
                        ))}
                    </div>

                    {/* Divider */}
                    <div
                        style={{
                            width: '1px',
                            height: '28px',
                            background: 'var(--border-color)',
                        }}
                    />

                    {/* Theme Toggle */}
                    <ThemeToggle />
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
