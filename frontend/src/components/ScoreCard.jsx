/**
 * ScoreCard.jsx - ATS Score Display
 * Circular progress indicator showing the ATS score (0-100)
 * with animated SVG ring and color gradient based on score.
 */

const ScoreCard = ({ score = 0 }) => {
    // Determine color based on score
    const getScoreColor = (s) => {
        if (s >= 70) return { color: 'var(--score-high)', label: 'Excellent' };
        if (s >= 50) return { color: 'var(--score-medium)', label: 'Good' };
        return { color: 'var(--score-low)', label: 'Needs Work' };
    };

    const { color, label } = getScoreColor(score);

    // SVG circle math
    const radius = 58;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    return (
        <div className="glass-card p-6 text-center animate-fade-in">
            <h3
                className="text-sm font-semibold mb-4 uppercase tracking-wide"
                style={{ color: 'var(--text-muted)' }}
            >
                ATS Score
            </h3>

            {/* Circular progress */}
            <div className="relative mx-auto" style={{ width: '160px', height: '160px' }}>
                <svg
                    width="160"
                    height="160"
                    viewBox="0 0 160 160"
                    className="transform -rotate-90"
                >
                    {/* Background circle */}
                    <circle
                        cx="80"
                        cy="80"
                        r={radius}
                        fill="none"
                        stroke="var(--border-color)"
                        strokeWidth="10"
                    />
                    {/* Progress circle */}
                    <circle
                        cx="80"
                        cy="80"
                        r={radius}
                        fill="none"
                        stroke={color}
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        style={{
                            transition: 'stroke-dashoffset 1.5s ease-in-out',
                            filter: `drop-shadow(0 0 6px ${color})`,
                        }}
                    />
                </svg>

                {/* Score text overlay */}
                <div
                    className="absolute inset-0 flex flex-col items-center justify-center"
                >
                    <span
                        className="text-4xl font-bold"
                        style={{ color, lineHeight: 1 }}
                    >
                        {score}
                    </span>
                    <span
                        className="text-xs font-medium mt-1"
                        style={{ color: 'var(--text-muted)' }}
                    >
                        out of 100
                    </span>
                </div>
            </div>

            {/* Label badge */}
            <div
                className="inline-block mt-4 px-4 py-1.5 rounded-full text-sm font-semibold"
                style={{
                    background: `${color}20`,
                    color: color,
                    border: `1px solid ${color}40`,
                }}
            >
                {label}
            </div>
        </div>
    );
};

export default ScoreCard;
