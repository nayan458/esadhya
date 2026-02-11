// src/services/caseRecordService.js
import axiosInstance from '../../../../services/axiosInterceptor';

// ==================== SERVICE CONFIGURATION ====================
const API_BASE_URL = '/api/child-case-record';

// ==================== API ENDPOINTS ====================
const ENDPOINTS = {
    // Check if record exists
    checkExist: (childId, registrationNo) =>
        `${API_BASE_URL}/isexist/${childId}/${registrationNo}`,

    // Get complete record
    getComplete: (childId, registrationNo) =>
        `${API_BASE_URL}/complete/get/${childId}/${registrationNo}`,

    // Get endpoints for individual sections
    getSection: {
        identification: (childId, registrationNo) =>
            `${API_BASE_URL}/section/identification/get/${childId}/${registrationNo}`,
        demographics: (childId, registrationNo) =>
            `${API_BASE_URL}/section/demographics/get/${childId}/${registrationNo}`,
        caseHistory: (childId, registrationNo) =>
            `${API_BASE_URL}/section/case-history/get/${childId}/${registrationNo}`,
        medicalDevelopmental: (childId, registrationNo) =>
            `${API_BASE_URL}/section/medical-developmental/get/${childId}/${registrationNo}`,
        socialEnvironmental: (childId, registrationNo) =>
            `${API_BASE_URL}/section/social-environmental/get/${childId}/${registrationNo}`,
        assessment: (childId, registrationNo) =>
            `${API_BASE_URL}/section/assessment/get/${childId}/${registrationNo}`,
    },

    // Submit endpoints
    submit: {
        complete: () => `${API_BASE_URL}/complete/submit`,
        identification: () => `${API_BASE_URL}/section/identification/submit`,
        demographics: () => `${API_BASE_URL}/section/demographics/submit`,
        caseHistory: () => `${API_BASE_URL}/section/case-history/submit`,
        medicalDevelopmental: () => `${API_BASE_URL}/section/medical-developmental/submit`,
        socialEnvironmental: () => `${API_BASE_URL}/section/social-environmental/submit`,
        assessment: () => `${API_BASE_URL}/section/assessment/submit`,
    }
};

// ==================== SERVICE FUNCTIONS ====================

/**
 * Check if a case record exists for the child
 */
export const checkIfCaseRecordExists = async (childId, registrationNo) => {
    try {
        const response = await axiosInstance.get(
            ENDPOINTS.checkExist(childId, registrationNo),
            {
                validateStatus: (status) => status < 500,
                timeout: 10000
            }
        );

        if (response.status === 200) {
            console.log('Record exists:', response.data);
            return response.data.exists || false;
        }

        return false;
    } catch (error) {
        console.error('Error checking case record existence:', error);
        return false;
    }
};

/**
 * Fetch complete case record with all sections
 */
export const fetchCompleteRecord = async (childId, registrationNo) => {
    try {
        const response = await axiosInstance.get(
            ENDPOINTS.getComplete(childId, registrationNo),
            { timeout: 15000 }
        );

        console.log('Complete record fetched:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error fetching complete record:', error);
        throw new Error(`Failed to fetch case record: ${error.message}`);
    }
};

/**
 * Fetch all sections of a case record (legacy - use fetchCompleteRecord instead)
 */
// export const fetchAllSections = async (childId, registrationNo) => {
//     try {
//         // Fetch complete record first
//         const completeRecord = await fetchCompleteRecord(childId, registrationNo);

//         if (!completeRecord) {
//             throw new Error('No record found');
//         }

//         // Extract sections from complete record
//         return {
//             identification: completeRecord.identification || {},
//             demographics: completeRecord.demographics || {},
//             caseHistory: completeRecord.caseHistory || {},
//             medicalDevelopmental: completeRecord.medicalDevelopmental || {},
//             socialEnvironmental: completeRecord.socialEnvironmental || {},
//             assessment: completeRecord.assessment || {},
//         };
//     } catch (error) {
//         console.error('Error fetching sections:', error);
//         throw new Error(`Failed to fetch case record: ${error.message}`);
//     }
// };
// In caseRecordService.js
export const fetchAllSections = async (childId, registrationNo) => {
    try {
        // Fetch complete record
        const response = await axiosInstance.get(
            ENDPOINTS.getComplete(childId, registrationNo),
            { timeout: 15000 }
        );

        console.log('Complete record fetched:', response.data);

        // Return the complete record including metadata
        return {
            identification: response.data.identification || {},
            demographics: response.data.demographics || {},
            caseHistory: response.data.caseHistory || {},
            medicalDevelopmental: response.data.medicalDevelopmental || {},
            socialEnvironmental: response.data.socialEnvironmental || {},
            assessment: response.data.assessment || {},
            metadata: response.data.metadata || {} // Make sure metadata is included
        };
    } catch (error) {
        console.error('Error fetching sections:', error);
        throw new Error(`Failed to fetch case record: ${error.message}`);
    }
};

/**
 * Submit complete case record with all sections
 */
// export const submitAllSections = async (data) => {
//     try {
//         console.log('Submitting complete case record...');

//         // Prepare the complete record data structure
//         const completeRecordData = {
//             childId: data.childId,
//             registrationNo: data.registrationNo,
//             fullname: data.fullname || data.fullname,

//             // Sections data
//             identification: data.identification || {},
//             demographics: data.demographics || {},
//             caseHistory: data.caseHistory || {},
//             medicalDevelopmental: data.medicalDevelopmental || {},
//             socialEnvironmental: data.socialEnvironmental || {},
//             assessment: data.assessment || {},

//             // Metadata
//             metadata: {
//                 submittedBy: data.submittedBy || data.user?.email || 'Unknown',
//                 status: data.isUpdate ? 'updated' : 'created',
//                 completionStatus: data.completionStatus || {
//                     totalSections: 6,
//                     completedSections: 6,
//                     completionPercentage: 100
//                 }
//             }
//         };

//         // Clean the data - remove empty objects/arrays
//         const cleanedData = cleanObject(completeRecordData);

//         console.log('Submitting data to:', ENDPOINTS.submit.complete());
//         console.log('Data structure:', cleanedData);

//         const response = await axiosInstance.post(
//             ENDPOINTS.submit.complete(),
//             cleanedData,
//             {
//                 timeout: 30000,
//                 headers: {
//                     'Content-Type': 'application/json'
//                 }
//             }
//         );

//         console.log('Submit response:', response.data);

//         return {
//             success: true,
//             message: 'Case record saved successfully!',
//             recordId: response.data.id || response.data.recordId,
//             timestamp: new Date().toISOString(),
//             data: response.data
//         };

//     } catch (error) {
//         console.error('Error submitting complete record:', error);

//         // Enhanced error handling
//         if (error.response) {
//             const errorMessage = error.response.data?.message ||
//                 error.response.data?.error ||
//                 'Failed to save data';
//             throw new Error(`API Error: ${errorMessage} (Status: ${error.response.status})`);
//         } else if (error.request) {
//             throw new Error('Network error: No response received from server');
//         } else {
//             throw new Error(`Request error: ${error.message}`);
//         }
//     }
// };
export const submitAllSections = async (data) => {
    try {
        console.log('Submitting complete case record...');

        // Prepare the complete record data structure
        const completeRecordData = {
            childId: data.childId,
            registrationNo: data.registrationNo,
            fullname: data.fullname || data.fullname,

            // Sections data
            identification: data.identification || {},
            demographics: data.demographics || {},
            caseHistory: data.caseHistory || {},
            medicalDevelopmental: data.medicalDevelopmental || {},
            socialEnvironmental: data.socialEnvironmental || {},
            assessment: data.assessment || {},

            // Metadata
            metadata: {
                submittedBy: data.submittedBy || data.user?.email || 'Unknown',
                status: 'completed', // This is important - set to 'completed'
                completedSections: 6,
                completionPercentage: 100,
                lastUpdated: new Date().toISOString(),
                ...(data.completionStatus || {
                    totalSections: 6,
                    completedSections: 6,
                    completionPercentage: 100
                })
            }
        };

        // Clean the data - remove empty objects/arrays
        const cleanedData = cleanObject(completeRecordData);

        console.log('Submitting data to:', ENDPOINTS.submit.complete());
        console.log('Data structure:', cleanedData);

        const response = await axiosInstance.post(
            ENDPOINTS.submit.complete(),
            cleanedData,
            {
                timeout: 30000,
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );

        console.log('Submit response:', response.data);

        return {
            success: true,
            message: 'Case record saved successfully!',
            recordId: response.data.id || response.data.recordId,
            timestamp: new Date().toISOString(),
            data: response.data
        };

    } catch (error) {
        console.error('Error submitting complete record:', error);

        // Enhanced error handling
        if (error.response) {
            const errorMessage = error.response.data?.message ||
                error.response.data?.error ||
                'Failed to save data';
            throw new Error(`API Error: ${errorMessage} (Status: ${error.response.status})`);
        } else if (error.request) {
            throw new Error('Network error: No response received from server');
        } else {
            throw new Error(`Request error: ${error.message}`);
        }
    }
};

/**
 * Submit a single section
 */
export const submitSingleSection = async (sectionName, data) => {
    try {
        console.log(`Submitting section: ${sectionName}`);

        // Prepare section-specific payload
        // let payload = {
        //     childId: data.childId,
        //     registrationNo: data.registrationNo,
        //     fullname: data.fullname || '',
        //     ...data[sectionName] // Add the section data
        // };
        let payload = {
            childId: data.childId,
            registrationNo: data.registrationNo,
            fullname: data.fullname || '',
            [sectionName]: data[sectionName] 
        };

        // Get the appropriate endpoint
        let endpoint;
        switch (sectionName) {
            case 'identification':
                endpoint = ENDPOINTS.submit.identification();
                break;
            case 'demographics':
                endpoint = ENDPOINTS.submit.demographics();
                break;
            case 'caseHistory':
                endpoint = ENDPOINTS.submit.caseHistory();
                break;
            case 'medicalDevelopmental':
                endpoint = ENDPOINTS.submit.medicalDevelopmental();
                break;
            case 'socialEnvironmental':
                endpoint = ENDPOINTS.submit.socialEnvironmental();
                break;
            case 'assessment':
                endpoint = ENDPOINTS.submit.assessment();
                break;
            default:
                throw new Error(`Invalid section name: ${sectionName}`);
        }

        console.log(`Submitting to endpoint: ${endpoint}`);

        const response = await axiosInstance.post(
            endpoint,
            cleanObject(payload),
            {
                timeout: 15000,
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );

        return {
            success: true,
            section: sectionName,
            data: response.data,
            timestamp: new Date().toISOString()
        };
    } catch (error) {
        console.error(`Error submitting section ${sectionName}:`, error);

        if (error.response) {
            const errorMessage = error.response.data?.message ||
                error.response.data?.error ||
                `Failed to save ${sectionName} section`;
            throw new Error(`API Error: ${errorMessage}`);
        } else if (error.request) {
            throw new Error(`Network error: No response received while saving ${sectionName}`);
        } else {
            throw new Error(`Request error: ${error.message}`);
        }
    }
};

/**
 * Get a specific section
 */
export const getSection = async (sectionName, childId, registrationNo) => {
    try {
        let endpoint;
        switch (sectionName) {
            case 'identification':
                endpoint = ENDPOINTS.getSection.identification(childId, registrationNo);
                break;
            case 'demographics':
                endpoint = ENDPOINTS.getSection.demographics(childId, registrationNo);
                break;
            case 'caseHistory':
                endpoint = ENDPOINTS.getSection.caseHistory(childId, registrationNo);
                break;
            case 'medicalDevelopmental':
                endpoint = ENDPOINTS.getSection.medicalDevelopmental(childId, registrationNo);
                break;
            case 'socialEnvironmental':
                endpoint = ENDPOINTS.getSection.socialEnvironmental(childId, registrationNo);
                break;
            case 'assessment':
                endpoint = ENDPOINTS.getSection.assessment(childId, registrationNo);
                break;
            default:
                throw new Error(`Invalid section name: ${sectionName}`);
        }

        const response = await axiosInstance.get(endpoint);
        return response.data;
    } catch (error) {
        console.error(`Error fetching section ${sectionName}:`, error);
        throw error;
    }
};

// ==================== UTILITY FUNCTIONS ====================

/**
 * Clean object by removing empty values
 */
const cleanObject = (obj) => {
    if (Array.isArray(obj)) {
        return obj.filter(item => item !== '' && item !== null && item !== undefined)
            .map(item => typeof item === 'object' ? cleanObject(item) : item)
            .filter(item => !(typeof item === 'object' && Object.keys(item).length === 0));
    }

    if (typeof obj !== 'object' || obj === null) {
        return obj;
    }

    return Object.entries(obj).reduce((acc, [key, value]) => {
        if (value === '' || value === null || value === undefined) {
            return acc;
        }

        if (Array.isArray(value)) {
            const cleanedArray = cleanObject(value);
            if (cleanedArray.length > 0) {
                acc[key] = cleanedArray;
            }
        } else if (typeof value === 'object') {
            const cleanedObj = cleanObject(value);
            if (Object.keys(cleanedObj).length > 0) {
                acc[key] = cleanedObj;
            }
        } else {
            acc[key] = value;
        }

        return acc;
    }, {});
};

/**
 * Prepare complete API data structure for backward compatibility
 */
export const prepareCompleteAPIData = (formData) => {
    return {
        childId: formData.childId,
        registrationNo: formData.registrationNo,
        fullname: formData.fullname,

        identification: formData.identification || {},
        demographics: formData.demographics || {},
        caseHistory: formData.caseHistory || {},
        medicalDevelopmental: formData.medicalDevelopmental || {},
        socialEnvironmental: formData.socialEnvironmental || {},
        assessment: formData.assessment || {},
    };
};

/**
 * Get section by name
 */
export const getSectionByName = (sectionName, formData) => {
    const sections = {
        identification: formData.identification,
        demographics: formData.demographics,
        caseHistory: formData.caseHistory,
        medicalDevelopmental: formData.medicalDevelopmental,
        socialEnvironmental: formData.socialEnvironmental,
        assessment: formData.assessment,
    };

    return sections[sectionName] || {};
};

/**
 * Convert frontend form data to backend API format
 */
export const convertToBackendFormat = (formData) => {
    return {
        childId: formData.childId,
        registrationNo: formData.registrationNo,
        fullname: formData.fullname,

        identification: cleanObject(formData.identification || {}),
        demographics: cleanObject(formData.demographics || {}),
        caseHistory: cleanObject(formData.caseHistory || {}),
        medicalDevelopmental: cleanObject(formData.medicalDevelopmental || {}),
        socialEnvironmental: cleanObject(formData.socialEnvironmental || {}),
        assessment: cleanObject(formData.assessment || {}),

        metadata: {
            submittedBy: formData.user?.email || 'Unknown',
            submissionDate: new Date().toISOString(),
            status: 'completed'
        }
    };
};

/**
 * Submit form data with automatic format conversion
 */
export const submitFormData = async (formData) => {
    const backendData = convertToBackendFormat(formData);
    return await submitAllSections(backendData);
};