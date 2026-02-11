// src/components/modules/Niti/services/reportService.js

import axiosInstance from "../../../../../services/axiosInterceptor";
import { API_URL } from "../../../../../config";

export const generateNitiReport = async (childId) => {
  try {
    const response = await axiosInstance.get(
      `${API_URL}/api/niti/report/${childId}`
    );
    return response.data;
  } catch (error) {
    console.error("Error generating NITI report:", error);
    throw error;
  }
};
