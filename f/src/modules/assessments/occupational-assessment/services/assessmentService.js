import axiosInstance from '../../../../services/axiosInterceptor';

// Create new assessment
export const createOccupationalAssessment = async (assessmentData) => {
    try {
        const response = await axiosInstance.post(
            '/api/occupational-assessment/create',
            assessmentData
        );
        return response.data;
    } catch (error) {
        throw error;
    }
};

// Get latest assessment for a child
export const getLatestAssessmentByChildId = async (childId) => {
    try {
        const response = await axiosInstance.get(
            `/api/occupational-assessment/child/${childId}/latest`
        );
        return response.data;
    } catch (error) {
        if (error.response?.status === 404) {
            return null; // No assessment found
        }
        throw error;
    }
};

// Update existing assessment
export const updateOccupationalAssessment = async (assessmentId, assessmentData) => {
    try {
        const response = await axiosInstance.put(
            `/api/occupational-assessment/${assessmentId}`,
            assessmentData
        );
        return response.data;
    } catch (error) {
        throw error;
    }
};

// Get all assessments for a child
export const getAssessmentsByChildId = async (childId) => {
    try {
        const response = await axiosInstance.get(
            `/api/occupational-assessment/child/${childId}`
        );
        return response.data;
    } catch (error) {
        if (error.response?.status === 404) {
            return { data: [] };
        }
        throw error;
    }
};

export default {
    createOccupationalAssessment,
    getLatestAssessmentByChildId,
    updateOccupationalAssessment,
    getAssessmentsByChildId,
};

