/**
 * FileUpload.jsx - Drag & Drop File Upload
 * Supports PDF and DOCX files with drag-drop, click-to-browse,
 * file validation, and animated upload state.
 */

import { useState, useRef, useCallback } from 'react';

// Allowed file types
const ALLOWED_TYPES = [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];
const ALLOWED_EXTENSIONS = ['.pdf', '.docx'];
const MAX_SIZE_MB = 10;
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;

const FileUpload = ({ onFileSelect, disabled = false }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [error, setError] = useState('');
    const fileInputRef = useRef(null);

    // Validate the selected file
    const validateFile = (file) => {
        const ext = '.' + file.name.split('.').pop().toLowerCase();
        if (!ALLOWED_EXTENSIONS.includes(ext)) {
            return `Invalid file type. Only ${ALLOWED_EXTENSIONS.join(', ')} files are allowed.`;
        }
        if (file.size > MAX_SIZE_BYTES) {
            return `File too large (${(file.size / 1024 / 1024).toFixed(1)} MB). Maximum is ${MAX_SIZE_MB} MB.`;
        }
        return '';
    };

    // Handle file selection (from input or drop)
    const handleFile = useCallback((file) => {
        setError('');
        const validationError = validateFile(file);
        if (validationError) {
            setError(validationError);
            setSelectedFile(null);
            return;
        }
        setSelectedFile(file);
        onFileSelect(file);
    }, [onFileSelect]);

    // Drag event handlers
    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!disabled) setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (disabled) return;

        const file = e.dataTransfer.files[0];
        if (file) handleFile(file);
    };

    const handleInputChange = (e) => {
        const file = e.target.files[0];
        if (file) handleFile(file);
    };

    const handleClick = () => {
        if (!disabled) fileInputRef.current?.click();
    };

    const removeFile = (e) => {
        e.stopPropagation();
        setSelectedFile(null);
        setError('');
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    // Format file size for display
    const formatSize = (bytes) => {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    };

    return (
        <div className="w-full">
            {/* Hidden file input */}
            <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx"
                onChange={handleInputChange}
                className="hidden"
            />

            {/* Drop zone */}
            <div
                onClick={handleClick}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className="relative cursor-pointer transition-all duration-300 rounded-2xl"
                style={{
                    border: `2px dashed ${isDragging ? 'var(--accent-primary)' : error ? 'var(--severity-high)' : 'var(--border-color)'}`,
                    background: isDragging ? 'var(--glow-color)' : 'var(--bg-card)',
                    padding: '48px 32px',
                    textAlign: 'center',
                    opacity: disabled ? 0.5 : 1,
                    pointerEvents: disabled ? 'none' : 'auto',
                }}
            >
                {/* Upload icon */}
                {!selectedFile ? (
                    <div className="animate-fade-in">
                        <div
                            className="mx-auto mb-4 flex items-center justify-center rounded-2xl"
                            style={{
                                width: '80px',
                                height: '80px',
                                background: 'var(--glow-color)',
                                fontSize: '36px',
                            }}
                        >
                            📤
                        </div>
                        <h3
                            className="text-lg font-semibold mb-2"
                            style={{ color: 'var(--text-primary)' }}
                        >
                            Drop your resume here
                        </h3>
                        <p
                            className="text-sm mb-4"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            or{' '}
                            <span style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>
                                click to browse
                            </span>
                        </p>
                        <div
                            className="flex items-center justify-center gap-4 text-xs"
                            style={{ color: 'var(--text-muted)' }}
                        >
                            <span className="flex items-center gap-1">
                                📎 PDF, DOCX
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                                📦 Max {MAX_SIZE_MB} MB
                            </span>
                        </div>
                    </div>
                ) : (
                    /* Selected file preview */
                    <div className="animate-fade-in">
                        <div
                            className="mx-auto mb-4 flex items-center justify-center rounded-2xl"
                            style={{
                                width: '80px',
                                height: '80px',
                                background: 'rgba(16, 185, 129, 0.1)',
                                fontSize: '36px',
                            }}
                        >
                            {selectedFile.name.endsWith('.pdf') ? '📕' : '📘'}
                        </div>
                        <h3
                            className="text-base font-semibold mb-1"
                            style={{
                                color: 'var(--text-primary)',
                                maxWidth: '300px',
                                margin: '0 auto',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            {selectedFile.name}
                        </h3>
                        <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>
                            {formatSize(selectedFile.size)}
                        </p>
                        <button
                            onClick={removeFile}
                            className="text-xs font-medium px-3 py-1 rounded-lg transition-all duration-200"
                            style={{
                                color: 'var(--severity-high)',
                                background: 'rgba(239, 68, 68, 0.1)',
                                border: '1px solid rgba(239, 68, 68, 0.3)',
                            }}
                        >
                            ✕ Remove
                        </button>
                    </div>
                )}
            </div>

            {/* Error message */}
            {error && (
                <div
                    className="mt-3 p-3 rounded-lg text-sm flex items-center gap-2 animate-fade-in"
                    style={{
                        background: 'rgba(239, 68, 68, 0.1)',
                        color: 'var(--severity-high)',
                        border: '1px solid rgba(239, 68, 68, 0.2)',
                    }}
                >
                    <span>⚠️</span>
                    {error}
                </div>
            )}
        </div>
    );
};

export default FileUpload;
