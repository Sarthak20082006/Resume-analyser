/**
 * SkillTags.jsx - Detected Skills Display
 * Shows categorized skill chips with confidence percentage bars.
 */

const SkillTags = ({ skills = [] }) => {
    // Group skills by category
    const grouped = skills.reduce((acc, skill) => {
        const cat = skill.category || 'Other';
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(skill);
        return acc;
    }, {});

    // Get color for confidence level
    const getConfidenceColor = (conf) => {
        if (conf >= 0.7) return 'var(--score-high)';
        if (conf >= 0.5) return 'var(--score-medium)';
        return 'var(--accent-primary)';
    };

    if (skills.length === 0) {
        return (
            <div className="glass-card p-6 animate-fade-in">
                <h3 className="text-sm font-semibold mb-3 uppercase tracking-wide"
                    style={{ color: 'var(--text-muted)' }}>
                    Detected Skills
                </h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    No skills detected. Make sure your resume includes a skills section.
                </p>
            </div>
        );
    }

    return (
        <div className="glass-card p-6 animate-fade-in">
            <div className="flex items-center justify-between mb-5">
                <h3 className="text-sm font-semibold uppercase tracking-wide"
                    style={{ color: 'var(--text-muted)' }}>
                    Detected Skills
                </h3>
                <span
                    className="text-xs font-medium px-2.5 py-1 rounded-full"
                    style={{
                        background: 'var(--glow-color)',
                        color: 'var(--accent-primary)',
                    }}
                >
                    {skills.length} found
                </span>
            </div>

            {/* Grouped skills */}
            <div className="flex flex-col gap-5">
                {Object.entries(grouped).map(([category, catSkills]) => (
                    <div key={category}>
                        <h4
                            className="text-xs font-semibold mb-2.5 uppercase tracking-wider"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            {category}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                            {catSkills.map((skill, i) => (
                                <div
                                    key={i}
                                    className="group relative flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-all duration-200 cursor-default"
                                    style={{
                                        background: 'var(--glow-color)',
                                        border: '1px solid var(--border-color)',
                                    }}
                                    title={`Confidence: ${Math.round(skill.confidence * 100)}%`}
                                >
                                    <span
                                        className="font-medium"
                                        style={{ color: 'var(--text-primary)' }}
                                    >
                                        {skill.name}
                                    </span>
                                    <span
                                        className="text-xs font-semibold"
                                        style={{ color: getConfidenceColor(skill.confidence) }}
                                    >
                                        {Math.round(skill.confidence * 100)}%
                                    </span>

                                    {/* Mini confidence bar */}
                                    <div
                                        className="absolute bottom-0 left-0 h-0.5 rounded-b-lg transition-all duration-500"
                                        style={{
                                            width: `${skill.confidence * 100}%`,
                                            background: getConfidenceColor(skill.confidence),
                                        }}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SkillTags;
