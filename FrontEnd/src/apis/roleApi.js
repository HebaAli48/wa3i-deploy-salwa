import { baseUrl } from "../utils/localization";
import { api, apiWithoutAuth } from "./api_config";
const roleBaseUrl = `${baseUrl}/roles`;

// Get all roles
export const getAllRoles = async () => {
  try {
    const response = await apiWithoutAuth.get(`${roleBaseUrl}/`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get all roles",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting roles:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// get role by id
export const getRoleById = async (id) => {
  try {
    const response = await apiWithoutAuth.get(`${roleBaseUrl}/${id}`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get role by id",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting role:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
