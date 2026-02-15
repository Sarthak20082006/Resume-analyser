/**
 * SectionStrength.jsx - Resume Section Strength Meter
 * Horizontal bar chart showing the strength of each resume section.
 */

const SectionStrength = ({ sections = [] }) => {
    // Get color based on score
    const getBarColor = (score) => {
        if (score >= 70) return 'var(--score-high)';
        if (score >= 50) return 'var(--score-medium)';
        return 'var(--score-low)';
    };

    // Get emoji icon for section
    const getSectionIcon = (name) => {
        const icons = {
            'Contact Information': '📧',
            'Skills': '🛠️',
            'Experience': '💼',
            'Education': '🎓',
            'Formatting': '📝',
            'Keywords': '🔑',
        };
        return icons[name] || '📋';
    };

    if (sections.length === 0) return null;

    return (
        <div className="glass-card p-6 animate-fade-in">
            <h3
                className="text-sm font-semibold mb-5 uppercase tracking-wide"
                style={{ color: 'var(--text-muted)' }}
            >
                Section Strength
            </h3>

            <div className="flex flex-col gap-4">
                {sections.map((section, i) => (
                    <div key={i} className="group">
                        {/* Section name and score */}
                        <div className="flex items-center justify-between mb-1.5">
                            <div className="flex items-center gap-2">
                                <span className="text-base">{getSectionIcon(section.section)}</span>
                                <span
                                    className="text-sm font-medium"
                                    style={{ color: 'var(--text-primary)' }}
                                >
                                    {section.section}
                                </span>
                            </div>
                            <span
                                className="text-sm font-bold"
                                style={{ color: getBarColor(section.score) }}
                            >
                                {section.score}%
                            </span>
                        </div>

                        {/* Progress bar */}
                        <div
                            className="w-full h-2 rounded-full overflow-hidden"
                            style={{ background: 'var(--border-color)' }}
                        >
                            <div
                                className="h-full rounded-full transition-all duration-1000 ease-out"
                                style={{
                                    width: `${section.score}%`,
                                    background: getBarColor(section.score),
                                    boxShadow: `0 0 8px ${getBarColor(section.score)}60`,
                                }}
                            />
                        </div>

                        {/* Feedback tooltip on hover */}
                        <p
                            className="text-xs mt-1 transition-opacity duration-200"
                            style={{ color: 'var(--text-muted)' }}
                        >
                            {section.feedback}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SectionStrength;
