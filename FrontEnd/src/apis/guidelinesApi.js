import { baseUrl } from "../utils/localization";
import { api, apiWithoutAuth } from "./api_config";
const guidelinesBaseUrl = `${baseUrl}/guidelines`;

// Get all guidelines
export const getAllGuidelines = async () => {
  try {
    const response = await apiWithoutAuth.get(`${guidelinesBaseUrl}/`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get all guidelines",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting guidelines:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// get guideline by id
export const getGuidelinesById = async (id) => {
  try {
    const response = await api.get(`${guidelinesBaseUrl}/${id}`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get guideline by id",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting guideline:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// get guideline by target group
export const getGuidelineTargetGroup = async () => {
  try {
    const response = await api.post(`${guidelinesBaseUrl}/target-group`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get guideline by target group",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting research by target group:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor Creates New guideline
export const createGuideline = async (guidelineData) => {
  try {
    const response = await api.post(`${guidelinesBaseUrl}/`, guidelineData);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Guideline Data created successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error creating guideline:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor edits New guideline info
export const editGuidelineInfo = async (id, guidelineData) => {
  try {
    const response = await api.patch(
      `${guidelinesBaseUrl}/${id}`,
      guidelineData
    );
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Guideline Data edited successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error editing guideline:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor edits guideline file
export const editGuidelineFile = async (id, guidelineFile) => {
  try {
    const response = await api.patch(
      `${guidelinesBaseUrl}/${id}/change-file`,
      guidelineFile
    );
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Guideline file edited successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error editing guideline file:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor edits guideline image
export const editGuidelineImage = async (id, guidelineImg) => {
  try {
    const response = await api.patch(
      `${guidelinesBaseUrl}/${id}/change-image`,
      guidelineImg
    );
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Guideline image edited successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error editing guideline image:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor deletes guideline
export const deleteGuidelineById = async (id) => {
  try {
    const response = await api.delete(`${guidelinesBaseUrl}/${id}`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Editor deleted guideline successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error in deleting guideline:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
