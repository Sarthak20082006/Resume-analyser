/**
 * JobRoles.jsx - Recommended Job Roles
 * Displays matching job role cards with match percentage and skill breakdown.
 */

const JobRoles = ({ roles = [] }) => {
    // Get color based on match percentage
    const getMatchColor = (pct) => {
        if (pct >= 70) return 'var(--score-high)';
        if (pct >= 40) return 'var(--score-medium)';
        return 'var(--accent-primary)';
    };

    // Role category icons
    const roleIcons = {
        'Frontend Developer': '🎨',
        'Backend Developer': '⚙️',
        'Full Stack Developer': '🔄',
        'Data Analyst': '📊',
        'Data Scientist': '🔬',
        'Data Engineer': '🏗️',
        'AI / ML Engineer': '🤖',
        'NLP Engineer': '💬',
        'DevOps Engineer': '🚀',
        'Cloud Engineer': '☁️',
        'Mobile Developer': '📱',
        'UI/UX Designer': '🎯',
        'Cybersecurity Analyst': '🔒',
        'Project Manager (Tech)': '📋',
        'QA / Test Engineer': '🧪',
    };

    if (roles.length === 0) {
        return (
            <div className="glass-card p-6 animate-fade-in">
                <h3 className="text-sm font-semibold mb-3 uppercase tracking-wide"
                    style={{ color: 'var(--text-muted)' }}>
                    Recommended Roles
                </h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    Add more skills to get job role recommendations.
                </p>
            </div>
        );
    }

    return (
        <div className="glass-card p-6 animate-fade-in">
            <h3
                className="text-sm font-semibold mb-5 uppercase tracking-wide"
                style={{ color: 'var(--text-muted)' }}
            >
                Recommended Roles
            </h3>

            <div className="flex flex-col gap-3">
                {roles.map((role, i) => {
                    const matchColor = getMatchColor(role.match_percentage);
                    const icon = roleIcons[role.title] || '💼';

                    return (
                        <div
                            key={i}
                            className="p-4 rounded-xl transition-all duration-200 hover:scale-[1.01]"
                            style={{
                                background: 'var(--bg-card)',
                                border: '1px solid var(--border-color)',
                            }}
                        >
                            {/* Role header */}
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">{icon}</span>
                                    <div>
                                        <h4
                                            className="text-sm font-bold"
                                            style={{ color: 'var(--text-primary)' }}
                                        >
                                            {role.title}
                                        </h4>
                                    </div>
                                </div>

                                {/* Match percentage badge */}
                                <div
                                    className="text-sm font-bold px-3 py-1 rounded-full"
                                    style={{
                                        background: `${matchColor}15`,
                                        color: matchColor,
                                        border: `1px solid ${matchColor}30`,
                                    }}
                                >
                                    {role.match_percentage}% Match
                                </div>
                            </div>

                            {/* Match progress bar */}
                            <div
                                className="w-full h-1.5 rounded-full mb-3"
                                style={{ background: 'var(--border-color)' }}
                            >
                                <div
                                    className="h-full rounded-full transition-all duration-1000"
                                    style={{
                                        width: `${role.match_percentage}%`,
                                        background: matchColor,
                                    }}
                                />
                            </div>

                            {/* Matched skills */}
                            {role.matched_skills && role.matched_skills.length > 0 && (
                                <div className="mb-2">
                                    <span
                                        className="text-xs font-semibold"
                                        style={{ color: 'var(--score-high)' }}
                                    >
                                        ✓ Matched:
                                    </span>
                                    <div className="flex flex-wrap gap-1 mt-1">
                                        {role.matched_skills.map((skill, j) => (
                                            <span
                                                key={j}
                                                className="text-xs px-2 py-0.5 rounded-md"
                                                style={{
                                                    background: 'rgba(16, 185, 129, 0.1)',
                                                    color: 'var(--score-high)',
                                                    border: '1px solid rgba(16, 185, 129, 0.2)',
                                                }}
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Missing skills */}
                            {role.missing_skills && role.missing_skills.length > 0 && (
                                <div>
                                    <span
                                        className="text-xs font-semibold"
                                        style={{ color: 'var(--score-medium)' }}
                                    >
                                        ○ To learn:
                                    </span>
                                    <div className="flex flex-wrap gap-1 mt-1">
                                        {role.missing_skills.map((skill, j) => (
                                            <span
                                                key={j}
                                                className="text-xs px-2 py-0.5 rounded-md"
                                                style={{
                                                    background: 'rgba(245, 158, 11, 0.1)',
                                                    color: '#b45309', // Darker amber for readability
                                                    border: '1px solid rgba(245, 158, 11, 0.2)',
                                                }}
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default JobRoles;
