/**
 * UploadPage.jsx - Landing / Upload Page
 * Hero section with file upload inside a styled card,
 * feature highlights with dynamic hover effects, and animated layout.
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FileUpload from '../components/FileUpload';
import LoadingSpinner from '../components/LoadingSpinner';
import { uploadResume } from '../services/api';

const UploadPage = () => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleAnalyze = async () => {
        if (!selectedFile) return;
        setLoading(true);
        setError('');
        try {
            const result = await uploadResume(selectedFile);
            navigate('/results', { state: { analysis: result } });
        } catch (err) {
            const message = err.response?.data?.detail || err.message || 'Failed to analyze resume. Please try again.';
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    const features = [
        {
            icon: '🧠',
            title: 'AI Skill Detection',
            desc: 'NLP-powered skill extraction with confidence scores',
            color: '#6366f1',
            bgColor: 'rgba(99, 102, 241, 0.12)',
        },
        {
            icon: '📊',
            title: 'ATS Scoring',
            desc: 'Get your resume scored 0–100 for ATS compatibility',
            color: '#10b981',
            bgColor: 'rgba(16, 185, 129, 0.12)',
        },
        {
            icon: '💼',
            title: 'Job Matching',
            desc: 'Smart role recommendations based on your skills',
            color: '#f59e0b',
            bgColor: 'rgba(245, 158, 11, 0.12)',
        },
        {
            icon: '💡',
            title: 'Smart Tips',
            desc: 'Actionable improvement suggestions with priorities',
            color: '#ec4899',
            bgColor: 'rgba(236, 72, 153, 0.12)',
        },
    ];

    // Stats to show social proof
    const stats = [
        { value: '120+', label: 'Skills Detected' },
        { value: '15', label: 'Job Roles' },
        { value: '6', label: 'ATS Sections' },
    ];

    return (
        <div className="min-h-[calc(100vh-68px)] flex flex-col">
            {loading && <LoadingSpinner />}

            {/* Floating particles background */}
            <div className="floating-particles" aria-hidden="true">
                <div className="particle particle-1" />
                <div className="particle particle-2" />
                <div className="particle particle-3" />
            </div>

            {/* Hero Section */}
            <div className="flex-1 flex flex-col items-center justify-center px-4 py-16">
                {/* Title */}
                <div className="text-center mb-10 animate-fade-in">
                    {/* Badge */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-5"
                        style={{
                            background: 'var(--glow-color)',
                            color: 'var(--accent-primary)',
                            border: '1px solid rgba(99, 102, 241, 0.25)',
                        }}
                    >
                        <span className="inline-block w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--accent-primary)' }} />
                        AI-Powered Resume Analysis
                    </div>

                    <h1
                        className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-4"
                        style={{ color: 'var(--text-primary)', letterSpacing: '-0.04em', lineHeight: 1.1 }}
                    >
                        AI Resume{' '}
                        <span
                            className="bg-clip-text text-transparent"
                            style={{ backgroundImage: 'var(--accent-gradient)' }}
                        >
                            Analyzer
                        </span>
                    </h1>
                    <p
                        className="text-base sm:text-lg max-w-md mx-auto"
                        style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}
                    >
                        Upload your resume and get instant insights — ATS score,
                        skill extraction, and improvement suggestions.
                    </p>
                </div>

                {/* Upload Card — wrapped in a styled glass container */}
                <div
                    className="w-full max-w-xl glass-card p-6 animate-fade-in animate-fade-in-delay-1"
                    style={{
                        borderRadius: '20px',
                        border: '1px solid var(--glass-border)',
                    }}
                >
                    {/* Card header */}
                    <div className="flex items-center gap-2 mb-4">
                        <div
                            className="w-3 h-3 rounded-full"
                            style={{ background: '#ef4444' }}
                        />
                        <div
                            className="w-3 h-3 rounded-full"
                            style={{ background: '#f59e0b' }}
                        />
                        <div
                            className="w-3 h-3 rounded-full"
                            style={{ background: '#10b981' }}
                        />
                        <span
                            className="ml-3 text-xs font-medium"
                            style={{ color: 'var(--text-muted)' }}
                        >
                            resume-upload
                        </span>
                    </div>

                    <FileUpload onFileSelect={setSelectedFile} disabled={loading} />

                    {/* Analyze button */}
                    {selectedFile && (
                        <button
                            onClick={handleAnalyze}
                            disabled={loading}
                            className="btn-primary w-full mt-5 text-center flex items-center justify-center gap-2"
                            style={{ padding: '16px 32px', fontSize: '1rem', borderRadius: '14px' }}
                        >
                            <span>🚀</span>
                            <span>Analyze Resume</span>
                        </button>
                    )}

                    {/* Error message */}
                    {error && (
                        <div
                            className="mt-4 p-4 rounded-xl text-sm animate-fade-in"
                            style={{
                                background: 'rgba(239, 68, 68, 0.08)',
                                color: 'var(--severity-high)',
                                border: '1px solid rgba(239, 68, 68, 0.2)',
                            }}
                        >
                            ⚠️ {error}
                        </div>
                    )}
                </div>

                {/* Stats row */}
                <div className="flex items-center gap-8 mt-8 animate-fade-in animate-fade-in-delay-2">
                    {stats.map((stat, i) => (
                        <div key={i} className="text-center">
                            <div
                                className="text-xl font-extrabold"
                                style={{ color: 'var(--accent-primary)' }}
                            >
                                {stat.value}
                            </div>
                            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Feature cards — with proper spacing */}
                <div
                    className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-14 w-full max-w-3xl animate-fade-in animate-fade-in-delay-3"
                >
                    {features.map((feature, i) => (
                        <div
                            key={i}
                            className="feature-card glass-card p-5 text-center group"
                            style={{
                                borderRadius: '18px',
                                cursor: 'default',
                                position: 'relative',
                                overflow: 'hidden',
                            }}
                        >
                            {/* Colored accent bar at top */}
                            <div
                                style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: '20%',
                                    right: '20%',
                                    height: '3px',
                                    background: feature.color,
                                    borderRadius: '0 0 4px 4px',
                                    opacity: 0.7,
                                    transition: 'all 0.3s ease',
                                }}
                                className="feature-accent"
                            />
                            {/* Icon with colored background */}
                            <div
                                className="mx-auto mb-3 flex items-center justify-center rounded-xl transition-transform duration-300"
                                style={{
                                    width: '48px',
                                    height: '48px',
                                    background: feature.bgColor,
                                    fontSize: '22px',
                                }}
                            >
                                {feature.icon}
                            </div>
                            <h3
                                className="text-sm font-bold mb-1.5"
                                style={{ color: 'var(--text-primary)' }}
                            >
                                {feature.title}
                            </h3>
                            <p
                                className="text-xs"
                                style={{ color: 'var(--text-muted)', lineHeight: 1.5 }}
                            >
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Footer */}
            <footer
                className="text-center py-6 text-xs"
                style={{ color: 'var(--text-muted)', borderTop: '1px solid var(--border-color)' }}
            >
                Built with ❤️ using React + FastAPI + spaCy
            </footer>
        </div>
    );
};

export default UploadPage;
