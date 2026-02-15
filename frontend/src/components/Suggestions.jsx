/**
 * Suggestions.jsx - Resume Improvement Suggestions
 * Card list of actionable suggestions with severity indicators.
 */

const Suggestions = ({ suggestions = [] }) => {
    // Severity styling
    const severityStyles = {
        high: {
            icon: '🔴',
            label: 'High Priority',
            bgClass: 'severity-high',
        },
        medium: {
            icon: '🟡',
            label: 'Medium',
            bgClass: 'severity-medium',
        },
        low: {
            icon: '🔵',
            label: 'Suggestion',
            bgClass: 'severity-low',
        },
    };

    // Category icons
    const categoryIcons = {
        skills: '🛠️',
        content: '📝',
        formatting: '📐',
        ats: '🤖',
    };

    if (suggestions.length === 0) {
        return (
            <div className="glass-card p-6 animate-fade-in">
                <h3 className="text-sm font-semibold mb-3 uppercase tracking-wide"
                    style={{ color: 'var(--text-muted)' }}>
                    Improvement Suggestions
                </h3>
                <div className="text-center py-4">
                    <span className="text-3xl mb-2 block">🎉</span>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        Your resume looks great! No major improvements needed.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="glass-card p-6 animate-fade-in">
            <div className="flex items-center justify-between mb-5">
                <h3
                    className="text-sm font-semibold uppercase tracking-wide"
                    style={{ color: 'var(--text-muted)' }}
                >
                    Improvement Suggestions
                </h3>
                <span
                    className="text-xs font-medium px-2.5 py-1 rounded-full"
                    style={{
                        background: suggestions.some(s => s.severity === 'high')
                            ? 'rgba(239, 68, 68, 0.1)'
                            : 'var(--glow-color)',
                        color: suggestions.some(s => s.severity === 'high')
                            ? 'var(--severity-high)'
                            : 'var(--accent-primary)',
                    }}
                >
                    {suggestions.length} tips
                </span>
            </div>

            <div className="flex flex-col gap-3">
                {suggestions.map((suggestion, i) => {
                    const severity = severityStyles[suggestion.severity] || severityStyles.low;
                    const catIcon = categoryIcons[suggestion.category] || '💡';

                    return (
                        <div
                            key={i}
                            className="p-4 rounded-xl transition-all duration-200"
                            style={{
                                background: 'var(--bg-card)',
                                border: '1px solid var(--border-color)',
                            }}
                        >
                            {/* Header */}
                            <div className="flex items-start gap-3 mb-2">
                                <span className="text-lg mt-0.5">{catIcon}</span>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span
                                            className={`text-xs font-semibold px-2 py-0.5 rounded-full ${severity.bgClass}`}
                                        >
                                            {severity.icon} {severity.label}
                                        </span>
                                    </div>
                                    <p
                                        className="text-sm font-medium"
                                        style={{ color: 'var(--text-primary)' }}
                                    >
                                        {suggestion.message}
                                    </p>
                                </div>
                            </div>

                            {/* Tip */}
                            <div
                                className="ml-9 mt-2 p-3 rounded-lg text-xs leading-relaxed"
                                style={{
                                    background: 'var(--glow-color)',
                                    color: 'var(--text-secondary)',
                                }}
                            >
                                💡 <strong>Tip:</strong> {suggestion.tip}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Suggestions;
