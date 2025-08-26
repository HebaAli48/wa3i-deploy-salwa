import { baseUrl } from "../utils/localization";
import { api, apiWithoutAuth } from "./api_config";
const safetyGuideBaseUrl = `${baseUrl}/safety-guides`;

// Get all safety guides
export const getAllSafetyGuides = async () => {
  try {
    const response = await apiWithoutAuth.get(`${safetyGuideBaseUrl}/`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get all safety guides",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting safety guides:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// get safety guide by id
export const getSafetyGuideById = async (id) => {
  try {
    const response = await api.get(`${safetyGuideBaseUrl}/${id}`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get safety guide by id",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting safety guide:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// get safety guide by type
export const getSafetyGuideByType = async (type) => {
  try {
    const response = await api.get(`${safetyGuideBaseUrl}/${type}`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get safety guide by type",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting safety guide:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor Creates New safety guide
export const createNewSafetyGuide = async (safetyGuideData) => {
  try {
    const response = await api.post(`${safetyGuideBaseUrl}/`, safetyGuideData);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Safety guide Data created successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error creating Safety guide:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor edits New safety guide info
export const editSafetyGuideInfo = async (id, safetyGuideData) => {
  try {
    const response = await api.patch(
      `${safetyGuideBaseUrl}/${id}`,
      safetyGuideData
    );
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Safety guide Data edited successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error editing Safety guide:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor edits New safety guide logo
export const editSafetyGuideLogo = async (id, safetyGuideLogo) => {
  try {
    const response = await api.patch(
      `${safetyGuideBaseUrl}/${id}/logo`,
      safetyGuideLogo
    );
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Safety guide Data edited successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error editing Safety guide:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor deletes safety guide
export const deleteSafetyGuideById = async (id) => {
  try {
    const response = await api.delete(`${safetyGuideBaseUrl}/${id}`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Editor deleted safety guides successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error in deleting safety guides:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
