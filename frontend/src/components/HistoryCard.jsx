/**
 * HistoryCard.jsx - Past Analysis Summary Card
 * Compact card showing filename, date, ATS score, and actions.
 */

const HistoryCard = ({ analysis, onView, onDelete }) => {
    const { filename, ats_score, created_at, file_size } = analysis;

    // Format date nicely
    const formatDate = (dateStr) => {
        try {
            const date = new Date(dateStr);
            return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
            });
        } catch {
            return dateStr;
        }
    };

    // Format file size
    const formatSize = (bytes) => {
        if (!bytes) return '';
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    };

    // Score color
    const scoreColor = ats_score >= 70
        ? 'var(--score-high)'
        : ats_score >= 50
            ? 'var(--score-medium)'
            : 'var(--score-low)';

    // File icon
    const fileIcon = filename?.endsWith('.pdf') ? '📕' : '📘';

    return (
        <div
            className="glass-card p-5 flex items-center gap-4 animate-fade-in cursor-pointer"
            style={{ borderRadius: '14px' }}
            onClick={() => onView?.(analysis)}
        >
            {/* File icon */}
            <div
                className="flex items-center justify-center rounded-xl shrink-0"
                style={{
                    width: '52px',
                    height: '52px',
                    background: 'var(--glow-color)',
                    fontSize: '24px',
                }}
            >
                {fileIcon}
            </div>

            {/* File info */}
            <div className="flex-1 min-w-0">
                <h4
                    className="text-sm font-semibold truncate"
                    style={{ color: 'var(--text-primary)' }}
                >
                    {filename}
                </h4>
                <div
                    className="flex items-center gap-2 mt-1 text-xs"
                    style={{ color: 'var(--text-muted)' }}
                >
                    <span>{formatDate(created_at)}</span>
                    {file_size > 0 && (
                        <>
                            <span>•</span>
                            <span>{formatSize(file_size)}</span>
                        </>
                    )}
                </div>
            </div>

            {/* Score badge */}
            <div className="text-center shrink-0">
                <div
                    className="text-xl font-bold"
                    style={{ color: scoreColor }}
                >
                    {ats_score}
                </div>
                <div
                    className="text-xs font-medium"
                    style={{ color: 'var(--text-muted)' }}
                >
                    ATS
                </div>
            </div>

            {/* Delete button */}
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    onDelete?.(analysis.id);
                }}
                className="shrink-0 w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{
                    background: 'rgba(239, 68, 68, 0.1)',
                    color: 'var(--severity-high)',
                    border: '1px solid rgba(239, 68, 68, 0.2)',
                }}
                title="Delete analysis"
            >
                🗑️
            </button>
        </div>
    );
};

export default HistoryCard;
