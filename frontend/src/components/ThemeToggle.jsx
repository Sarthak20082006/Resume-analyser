/**
 * ThemeToggle.jsx - Dark/Light Mode Toggle
 * Animated sun/moon toggle button for switching themes.
 */

import { useState, useEffect } from 'react';

const ThemeToggle = () => {
    const [dark, setDark] = useState(() => {
        // Check localStorage or system preference on initial load
        const saved = localStorage.getItem('theme');
        if (saved) return saved === 'dark';
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    });

    useEffect(() => {
        // Apply theme class to document root
        if (dark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', dark ? 'dark' : 'light');
    }, [dark]);

    return (
        <button
            onClick={() => setDark(!dark)}
            className="relative w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
            style={{
                background: dark
                    ? 'rgba(99, 102, 241, 0.15)'
                    : 'rgba(245, 158, 11, 0.15)',
                border: `1px solid ${dark ? 'rgba(99, 102, 241, 0.3)' : 'rgba(245, 158, 11, 0.3)'}`,
            }}
            aria-label="Toggle theme"
            title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
            {/* Sun icon */}
            <svg
                className="absolute transition-all duration-500"
                style={{
                    width: '22px',
                    height: '22px',
                    opacity: dark ? 0 : 1,
                    transform: dark ? 'rotate(90deg) scale(0)' : 'rotate(0deg) scale(1)',
                    color: '#f59e0b',
                }}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
            >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>

            {/* Moon icon */}
            <svg
                className="absolute transition-all duration-500"
                style={{
                    width: '20px',
                    height: '20px',
                    opacity: dark ? 1 : 0,
                    transform: dark ? 'rotate(0deg) scale(1)' : 'rotate(-90deg) scale(0)',
                    color: '#818cf8',
                }}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
            >
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
        </button>
    );
};

export default ThemeToggle;
