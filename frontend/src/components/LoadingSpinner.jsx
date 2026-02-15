/**
 * LoadingSpinner.jsx - Animated Loading Overlay
 * Shows a pulsing animation with status text during resume analysis.
 */

const LoadingSpinner = ({ message = 'Analyzing your resume...' }) => {
    const steps = [
        { icon: '📄', label: 'Parsing document' },
        { icon: '🔍', label: 'Extracting information' },
        { icon: '🧠', label: 'Detecting skills' },
        { icon: '📊', label: 'Calculating ATS score' },
        { icon: '💡', label: 'Generating suggestions' },
    ];

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ background: 'rgba(0, 0, 0, 0.5)', backdropFilter: 'blur(8px)' }}
        >
            <div
                className="glass-card p-8 text-center animate-fade-in"
                style={{ maxWidth: '400px', width: '90%' }}
            >
                {/* Spinning circle */}
                <div
                    className="mx-auto mb-6"
                    style={{ width: '64px', height: '64px', position: 'relative' }}
                >
                    <svg className="animate-spin" width="64" height="64" viewBox="0 0 64 64">
                        <circle
                            cx="32" cy="32" r="28"
                            fill="none"
                            stroke="var(--border-color)"
                            strokeWidth="4"
                        />
                        <circle
                            cx="32" cy="32" r="28"
                            fill="none"
                            stroke="url(#spinGradient)"
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeDasharray="80 176"
                        />
                        <defs>
                            <linearGradient id="spinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#6366f1" />
                                <stop offset="100%" stopColor="#a855f7" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>

                {/* Title */}
                <h3
                    className="text-lg font-semibold mb-4"
                    style={{ color: 'var(--text-primary)' }}
                >
                    {message}
                </h3>

                {/* Steps list */}
                <div className="flex flex-col gap-2">
                    {steps.map((step, i) => (
                        <div
                            key={i}
                            className="flex items-center gap-3 px-4 py-2 rounded-lg animate-fade-in"
                            style={{
                                background: 'var(--glow-color)',
                                animationDelay: `${i * 0.3}s`,
                                opacity: 0,
                            }}
                        >
                            <span className="text-lg">{step.icon}</span>
                            <span
                                className="text-sm font-medium"
                                style={{ color: 'var(--text-secondary)' }}
                            >
                                {step.label}
                            </span>
                        </div>
                    ))}
                </div>

                <p
                    className="mt-4 text-xs"
                    style={{ color: 'var(--text-muted)' }}
                >
                    This may take a few seconds...
                </p>
            </div>
        </div>
    );
};

export default LoadingSpinner;
