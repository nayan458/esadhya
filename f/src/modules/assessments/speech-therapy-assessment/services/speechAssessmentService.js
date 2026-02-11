// src/services/speechAssessmentService.js

import axiosInstance from "../../../../services/axiosInterceptor";


/**
 * Create new speech assessment
 */
export const createSpeechAssessment = async (assessmentData) => {
    try {
        const response = await axiosInstance.post('/api/speech-assessment/create', assessmentData);
        return response.data;
    } catch (error) {
        throw error;
    }
};

/**
 * Get latest assessment for a child
 */
export const getLatestSpeechAssessmentByChildId = async (childId) => {
    try {
        const response = await axiosInstance.get(`/api/speech-assessment/child/${childId}/latest`);
        return response.data;
    } catch (error) {
        if (error.response?.status === 404) {
            return null; // No assessment found
        }
        throw error;
    }
};

/**
 * Update existing speech assessment
 */
export const updateSpeechAssessment = async (assessmentId, assessmentData) => {
    try {
        const response = await axiosInstance.put(`/api/speech-assessment/${assessmentId}`, assessmentData);
        return response.data;
    } catch (error) {
        throw error;
    }
};

/**
 * Get all speech assessments for a child
 */
export const getSpeechAssessmentsByChildId = async (childId) => {
    try {
        const response = await axiosInstance.get(`/api/speech-assessment/child/${childId}`);
        return response.data;
    } catch (error) {
        if (error.response?.status === 404) {
            return { data: [] };
        }
        throw error;
    }
};

// Named exports
export default {
    createSpeechAssessment,
    getLatestSpeechAssessmentByChildId,
    updateSpeechAssessment,
    getSpeechAssessmentsByChildId,
};
