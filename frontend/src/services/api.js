/**
 * api.js - Backend API Service
 * Centralized API calls to the FastAPI backend.
 * Uses axios for HTTP requests with error handling.
 */

import axios from 'axios';

// Base URL for the API — uses Vite proxy in development
const API_BASE = '/api';

// Create an axios instance with default config
const api = axios.create({
    baseURL: API_BASE,
    timeout: 60000, // 60 seconds (resume analysis can take time)
});

/**
 * Upload a resume file for analysis.
 * @param {File} file - The PDF or DOCX file to upload
 * @returns {Promise<Object>} The analysis result
 */
export const uploadResume = async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await api.post('/upload', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};

/**
 * Get all analysis history (last 5).
 * @returns {Promise<Object>} { history: [...], count: number }
 */
export const getHistory = async () => {
    const response = await api.get('/history');
    return response.data;
};

/**
 * Get a specific analysis by ID.
 * @param {number} id - The analysis ID
 * @returns {Promise<Object>} The full analysis data
 */
export const getAnalysisById = async (id) => {
    const response = await api.get(`/history/${id}`);
    return response.data;
};

/**
 * Delete an analysis from history.
 * @param {number} id - The analysis ID to delete
 * @returns {Promise<Object>} Confirmation message
 */
export const deleteAnalysis = async (id) => {
    const response = await api.delete(`/history/${id}`);
    return response.data;
};

export default api;
