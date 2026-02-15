/**
 * ResultsPage.jsx - Analysis Results Dashboard
 * Displays the full analysis: ATS score, skills, section strengths,
 * job roles, suggestions, and extracted info in a modern dashboard layout.
 */

import { useLocation, useNavigate, Link } from 'react-router-dom';
import ScoreCard from '../components/ScoreCard';
import SkillTags from '../components/SkillTags';
import SectionStrength from '../components/SectionStrength';
import Suggestions from '../components/Suggestions';
import JobRoles from '../components/JobRoles';

const ResultsPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const analysis = location.state?.analysis;

    // If no analysis data, redirect to upload
    if (!analysis) {
        return (
            <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-4">
                <div className="text-center glass-card p-10" style={{ maxWidth: '420px' }}>
                    <span className="text-5xl mb-4 block">📄</span>
                    <h2
                        className="text-xl font-bold mb-2"
                        style={{ color: 'var(--text-primary)' }}
                    >
                        No Analysis Found
                    </h2>
                    <p
                        className="text-sm mb-6"
                        style={{ color: 'var(--text-secondary)' }}
                    >
                        Upload a resume first to see the analysis results.
                    </p>
                    <Link to="/" className="btn-primary inline-block no-underline">
                        Upload Resume
                    </Link>
                </div>
            </div>
        );
    }

    const {
        filename,
        file_size,
        extracted_info,
        skills,
        ats_score,
        section_strengths,
        job_roles,
        suggestions,
        keyword_density,
        summary,
    } = analysis;

    // Format file size
    const formatSize = (bytes) => {
        if (!bytes) return '';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4 animate-fade-in">
                <div>
                    <h1
                        className="text-2xl font-bold mb-1"
                        style={{ color: 'var(--text-primary)' }}
                    >
                        Analysis Results
                    </h1>
                    <div
                        className="flex items-center gap-2 text-sm"
                        style={{ color: 'var(--text-muted)' }}
                    >
                        <span>{filename?.endsWith('.pdf') ? '📕' : '📘'}</span>
                        <span className="font-medium">{filename}</span>
                        {file_size > 0 && <span>• {formatSize(file_size)}</span>}
                    </div>
                </div>

                <button
                    onClick={() => navigate('/')}
                    className="btn-primary flex items-center gap-2"
                >
                    <span>📄</span>
                    <span>Analyze Another</span>
                </button>
            </div>

            {/* Summary banner */}
            {summary && (
                <div
                    className="glass-card p-4 mb-6 flex items-center gap-3 animate-fade-in"
                    style={{ borderLeft: '4px solid var(--accent-primary)' }}
                >
                    <span className="text-xl">📋</span>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {summary}
                    </p>
                </div>
            )}

            {/* Dashboard Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column — Score + Extracted Info + Section Strength */}
                <div className="flex flex-col gap-6">
                    {/* ATS Score */}
                    <div className="animate-fade-in animate-fade-in-delay-1">
                        <ScoreCard score={ats_score} />
                    </div>

                    {/* Extracted Info */}
                    <div className="glass-card p-6 animate-fade-in animate-fade-in-delay-2">
                        <h3
                            className="text-sm font-semibold mb-4 uppercase tracking-wide"
                            style={{ color: 'var(--text-muted)' }}
                        >
                            Extracted Info
                        </h3>
                        <div className="flex flex-col gap-3">
                            <InfoRow icon="👤" label="Name" value={extracted_info?.name} />
                            <InfoRow icon="📧" label="Email" value={extracted_info?.email} />
                            <InfoRow icon="📱" label="Phone" value={extracted_info?.phone} />
                            {extracted_info?.education?.length > 0 && (
                                <div>
                                    <span
                                        className="text-xs font-semibold flex items-center gap-1.5 mb-1"
                                        style={{ color: 'var(--text-muted)' }}
                                    >
                                        🎓 Education
                                    </span>
                                    {extracted_info.education.map((edu, i) => (
                                        <p key={i} className="text-xs ml-5 mb-1" style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                                            • {edu}
                                        </p>
                                    ))}
                                </div>
                            )}
                            {extracted_info?.experience?.length > 0 && (
                                <div>
                                    <span
                                        className="text-xs font-semibold flex items-center gap-1.5 mb-1"
                                        style={{ color: 'var(--text-muted)' }}
                                    >
                                        💼 Experience
                                    </span>
                                    {extracted_info.experience.slice(0, 4).map((exp, i) => (
                                        <p key={i} className="text-xs ml-5 mb-1" style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                                            • {exp}
                                        </p>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Section Strength */}
                    <div className="animate-fade-in animate-fade-in-delay-3">
                        <SectionStrength sections={section_strengths} />
                    </div>
                </div>

                {/* Middle Column — Skills + Keywords */}
                <div className="flex flex-col gap-6">
                    {/* Skills */}
                    <div className="animate-fade-in animate-fade-in-delay-2">
                        <SkillTags skills={skills} />
                    </div>

                    {/* Keyword Density */}
                    {keyword_density && Object.keys(keyword_density).length > 0 && (
                        <div className="glass-card p-6 animate-fade-in animate-fade-in-delay-3">
                            <h3
                                className="text-sm font-semibold mb-4 uppercase tracking-wide"
                                style={{ color: 'var(--text-muted)' }}
                            >
                                Keyword Heatmap
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {Object.entries(keyword_density).slice(0, 20).map(([word, count], i) => {
                                    // Scale font size and opacity based on frequency
                                    const maxCount = Math.max(...Object.values(keyword_density));
                                    const intensity = count / maxCount;
                                    return (
                                        <span
                                            key={i}
                                            className="px-2.5 py-1 rounded-lg text-xs font-medium transition-all duration-200 cursor-default"
                                            style={{
                                                background: `rgba(99, 102, 241, ${0.08 + intensity * 0.25})`,
                                                color: 'var(--accent-primary)',
                                                fontSize: `${0.7 + intensity * 0.3}rem`,
                                                border: '1px solid var(--border-color)',
                                            }}
                                            title={`Appears ${count} times`}
                                        >
                                            {word}
                                            <sup
                                                className="ml-1"
                                                style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}
                                            >
                                                {count}
                                            </sup>
                                        </span>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>

                {/* Right Column — Job Roles + Suggestions */}
                <div className="flex flex-col gap-6">
                    {/* Job Roles */}
                    <div className="animate-fade-in animate-fade-in-delay-3">
                        <JobRoles roles={job_roles} />
                    </div>

                    {/* Suggestions */}
                    <div className="animate-fade-in animate-fade-in-delay-4">
                        <Suggestions suggestions={suggestions} />
                    </div>
                </div>
            </div>
        </div>
    );
};

/* Small helper component for extracted info rows */
const InfoRow = ({ icon, label, value }) => (
    <div className="flex items-center gap-2">
        <span className="text-sm">{icon}</span>
        <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)', minWidth: '45px' }}>
            {label}
        </span>
        <span
            className="text-sm font-medium truncate"
            style={{
                color: value && value !== 'Not detected'
                    ? 'var(--text-primary)'
                    : 'var(--text-muted)',
                fontStyle: value === 'Not detected' ? 'italic' : 'normal',
            }}
        >
            {value || 'Not detected'}
        </span>
    </div>
);

export default ResultsPage;
