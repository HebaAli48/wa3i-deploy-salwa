import { baseUrl } from "../utils/localization";
import { api, apiWithoutAuth } from "./api_config";
const researchBaseUrl = `${baseUrl}/researches`;

// Get all researches
export const getAllResearches = async () => {
  try {
    const response = await apiWithoutAuth.get(`${researchBaseUrl}/`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get all researches",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting researches:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// get research by id
export const getResearchById = async (id) => {
  try {
    const response = await api.get(`${researchBaseUrl}/${id}`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get research by id",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting research:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// get research by target group
export const getResearchByTargetGroup = async () => {
  try {
    const response = await api.post(`${researchBaseUrl}/target-group`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get research by target group",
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

// Editor Creates New research
export const createNewResearch = async (researchData) => {
  try {
    const response = await api.post(`${researchBaseUrl}/`, researchData);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Research Data created successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error creating Research:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor edits New research info
export const editResearchInfo = async (id, researchData) => {
  try {
    const response = await api.patch(`${researchBaseUrl}/${id}`, researchData);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Research Data edited successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error editing research:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor edits research file
export const editResearchFile = async (id, researchFile) => {
  try {
    const response = await api.patch(
      `${researchBaseUrl}/${id}/change-file`,
      researchFile
    );
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Research file edited successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error editing research file:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor edits research image
export const editResearchImage = async (id, researchImg) => {
  try {
    const response = await api.patch(
      `${researchBaseUrl}/${id}/change-image`,
      researchImg
    );
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Research image edited successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error editing research image:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor deletes research
export const deleteResearchById = async (id) => {
  try {
    const response = await api.delete(`${researchBaseUrl}/${id}`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Editor deleted research successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error in deleting research:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
