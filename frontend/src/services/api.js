import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Submit interest form data
 */
export const submitInterest = async ({ name, email, selectedStep }) => {
  const response = await api.post('/interest', { name, email, selectedStep });
  return response.data;
};

/**
 * Upload a file for processing
 */
export const uploadFile = async (formData) => {
  const response = await api.post('/files/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

/**
 * Get job status
 */
export const getJobStatus = async (jobId) => {
  const response = await api.get(`/jobs/${jobId}`);
  return response.data;
};

/**
 * Get processed results
 */
export const getResult = async (jobId) => {
  const response = await api.get(`/results/${jobId}`);
  return response.data;
};

/**
 * Health check
 */
export const healthCheck = async () => {
  const response = await api.get('/health');
  return response.data;
};

export default api;
