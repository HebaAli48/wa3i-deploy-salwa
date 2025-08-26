import { baseUrl } from "../utils/localization";
import { api, apiWithoutAuth } from "./api_config";
const govBaseUrl = `${baseUrl}/governorate`;

// Get all govs
export const getAllGovernorates = async () => {
  try {
    const response = await apiWithoutAuth.get(`${govBaseUrl}/`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get all governorates",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting governorates:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// get gov by id
export const getGovernorateById = async (id) => {
  try {
    const response = await apiWithoutAuth.get(`${govBaseUrl}/${id}`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get governorate by id",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting governorate:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor Creates New gov
export const createNewGovernorate = async (govData) => {
  try {
    const response = await api.post(`${govBaseUrl}/`, govData);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Governorate created successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error creating governorate:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Admin deletes gov
export const deleteGovernorateById = async (id) => {
  try {
    const response = await api.delete(`${govBaseUrl}/${id}`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Editor deleted governorate successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error in deleting governorate:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
