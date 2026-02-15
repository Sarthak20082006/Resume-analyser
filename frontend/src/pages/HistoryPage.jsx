/**
 * HistoryPage.jsx - Analysis History
 * Shows the last 5 stored analyses with details and actions.
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import HistoryCard from '../components/HistoryCard';
import { getHistory, deleteAnalysis } from '../services/api';

const HistoryPage = () => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // Fetch history on mount
    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        setLoading(true);
        setError('');
        try {
            const data = await getHistory();
            setHistory(data.history || []);
        } catch (err) {
            setError('Failed to load history. Is the backend running?');
        } finally {
            setLoading(false);
        }
    };

    // View full analysis details
    const handleView = (analysis) => {
        navigate('/results', { state: { analysis: analysis.analysis_data } });
    };

    // Delete an analysis
    const handleDelete = async (id) => {
        try {
            await deleteAnalysis(id);
            setHistory((prev) => prev.filter((a) => a.id !== id));
        } catch (err) {
            setError('Failed to delete analysis.');
        }
    };

    return (
        <div className="max-w-2xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8 animate-fade-in">
                <div>
                    <h1
                        className="text-2xl font-bold mb-1"
                        style={{ color: 'var(--text-primary)' }}
                    >
                        Analysis History
                    </h1>
                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                        Your recent resume analyses (last 5)
                    </p>
                </div>

                <button
                    onClick={fetchHistory}
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
                    style={{
                        background: 'var(--glow-color)',
                        border: '1px solid var(--border-color)',
                    }}
                    title="Refresh"
                >
                    🔄
                </button>
            </div>

            {/* Error */}
            {error && (
                <div
                    className="p-4 rounded-xl text-sm mb-6 animate-fade-in"
                    style={{
                        background: 'rgba(239, 68, 68, 0.1)',
                        color: 'var(--severity-high)',
                        border: '1px solid rgba(239, 68, 68, 0.2)',
                    }}
                >
                    ⚠️ {error}
                </div>
            )}

            {/* Loading state */}
            {loading && (
                <div className="flex flex-col gap-4">
                    {[1, 2, 3].map((i) => (
                        <div
                            key={i}
                            className="glass-card p-5 animate-pulse"
                            style={{ height: '80px', borderRadius: '14px' }}
                        />
                    ))}
                </div>
            )}

            {/* History list */}
            {!loading && history.length > 0 && (
                <div className="flex flex-col gap-3">
                    {history.map((analysis, i) => (
                        <div
                            key={analysis.id}
                            className="animate-fade-in"
                            style={{ animationDelay: `${i * 0.1}s`, opacity: 0 }}
                        >
                            <HistoryCard
                                analysis={analysis}
                                onView={handleView}
                                onDelete={handleDelete}
                            />
                        </div>
                    ))}
                </div>
            )}

            {/* Empty state */}
            {!loading && history.length === 0 && !error && (
                <div
                    className="glass-card p-10 text-center animate-fade-in"
                    style={{ borderRadius: '14px' }}
                >
                    <span className="text-5xl mb-4 block">📭</span>
                    <h3
                        className="text-lg font-semibold mb-2"
                        style={{ color: 'var(--text-primary)' }}
                    >
                        No Analyses Yet
                    </h3>
                    <p
                        className="text-sm mb-6"
                        style={{ color: 'var(--text-secondary)' }}
                    >
                        Upload your first resume to see it here.
                    </p>
                    <button
                        onClick={() => navigate('/')}
                        className="btn-primary"
                    >
                        Upload Resume
                    </button>
                </div>
            )}

            {/* Score history graph (simple bar chart) */}
            {!loading && history.length > 1 && (
                <div className="glass-card p-6 mt-6 animate-fade-in animate-fade-in-delay-2">
                    <h3
                        className="text-sm font-semibold mb-4 uppercase tracking-wide"
                        style={{ color: 'var(--text-muted)' }}
                    >
                        Score History
                    </h3>
                    <div className="flex items-end gap-3 justify-center" style={{ height: '120px' }}>
                        {history.slice().reverse().map((a, i) => {
                            const barHeight = (a.ats_score / 100) * 100;
                            const barColor = a.ats_score >= 70
                                ? 'var(--score-high)'
                                : a.ats_score >= 50
                                    ? 'var(--score-medium)'
                                    : 'var(--score-low)';
                            return (
                                <div
                                    key={i}
                                    className="flex flex-col items-center gap-1"
                                    style={{ flex: 1, maxWidth: '60px' }}
                                >
                                    <span
                                        className="text-xs font-bold"
                                        style={{ color: barColor }}
                                    >
                                        {a.ats_score}
                                    </span>
                                    <div
                                        className="w-full rounded-t-lg transition-all duration-700"
                                        style={{
                                            height: `${barHeight}px`,
                                            background: barColor,
                                            opacity: 0.8,
                                            minHeight: '4px',
                                        }}
                                    />
                                    <span
                                        className="text-xs truncate w-full text-center"
                                        style={{ color: 'var(--text-muted)', fontSize: '0.6rem' }}
                                    >
                                        {a.filename?.split('.')[0]?.slice(0, 8)}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
};

export default HistoryPage;
