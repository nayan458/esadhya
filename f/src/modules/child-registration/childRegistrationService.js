import axios from 'axios';

const API_BASE_URL = 'http://localhost:8081/api';

// Configure axios defaults
const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 30000, // 30 seconds
    headers: {
        'Content-Type': 'multipart/form-data',
    },
});

// Add request interceptor for logging
api.interceptors.request.use((config) => {
    console.log('Making API request:', config.method?.toUpperCase(), config.url);
    return config;
}, (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
});

// Add response interceptor for logging
api.interceptors.response.use((response) => {
    console.log('API response received:', response.status, response.data);
    return response;
}, (error) => {
    console.error('Response error:', error);
    return Promise.reject(error);
});

export const childRegistrationService = {
    // Register new child
    registerChild: async (formData) => {
        const data = new FormData();

        const childData = {
            fullname: formData.studentFullName,
            username: formData.userName,
            password: formData.password,
            gender: formData.gender?.value || formData.gender,
            dateOfBirth: formData.dob ? formData.dob.toISOString() : null,
            registrationNo: formData.studentRegistrationNumber,
            email: formData.email,
            contactNo: formData.contactNumber,
            houseNo: formData.houseNo,
            street: formData.street,
            country: formData.country,
            state: formData.state,
            district: formData.district,
            belonging: formData.belonging?.toLowerCase() || '',
            cityOrMandal: formData.cityOrMandal,
            address: formData.schoolAddress,
            class_s: formData.class_s,
            academicYear: formData.academicYear,
            parentId: formData.parentId || null,
            lastmodifiedBy: "admin"
        };

        data.append('childData', JSON.stringify(childData));

        if (formData.schoolLogo) {
            data.append('childPicture', formData.schoolLogo);
        }

        return api.post('/registerchild', data);
    },

    // Check if child exists
    checkChildExists: async (registrationNo) => {
        return api.get(`/ischildexist/${registrationNo}`);
    },

    // Get all children
    getAllChildren: async () => {
        return api.get('/getallchilddetails');
    },

    // Get child picture
    getChildPicture: async (registrationNo) => {
        return api.get(`/child/${registrationNo}/picture`, {
            responseType: 'blob' // Important for binary data
        });
    }
};

export default childRegistrationService;
