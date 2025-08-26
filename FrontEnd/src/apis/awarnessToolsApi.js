import { baseUrl } from "../utils/localization";
import { api, apiWithoutAuth } from "./api_config";
const awarnessToolsBaseUrl = `${baseUrl}/awareness-tools`;

// Get all awarness tools
export const getAllAwarenessTools = async () => {
  try {
    const response = await apiWithoutAuth.get(`${awarnessToolsBaseUrl}/`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get all awarness tools",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting awarness tools:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// get awarness tool by id
export const getAwarenessToolById = async (id) => {
  try {
    const response = await api.get(`${awarnessToolsBaseUrl}/${id}`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get awarness tool by id",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting awarness tool:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// get awarness tools by target group
export const getAwarenessToolByTargetGroup = async () => {
  try {
    const response = await api.post(`${awarnessToolsBaseUrl}/target-group`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get awarness tools by target group",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting awarness tools by target group:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor Creates New awarness tool
export const createNewAwarenessTool = async (awarnessToolData) => {
  try {
    const response = await api.post(
      `${awarnessToolsBaseUrl}/`,
      awarnessToolData
    );
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Awarness tool Data created successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error creating awarness tool:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor edits New awarness tool info
export const editAwarenessToolInfo = async (id, awarnessToolData) => {
  try {
    const response = await api.patch(
      `${awarnessToolsBaseUrl}/${id}`,
      awarnessToolData
    );
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Awarness Tool Data edited successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error editing awarness tool:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor edits awarnnessTool file
export const editAwarenessToolFile = async (id, awarnessToolFile) => {
  try {
    const response = await api.patch(
      `${awarnessToolsBaseUrl}/${id}/change-file`,
      awarnessToolFile
    );
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Awarness tool file edited successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error editing awarness tool file:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor edits awarnnessTool image
export const editAwarenessToolImage = async (id, awarnessToolImg) => {
  try {
    const response = await api.patch(
      `${awarnessToolsBaseUrl}/${id}/change-image`,
      awarnessToolImg
    );
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Awarness tool image edited successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error editing awarness tool image:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor deletes awarnnessTool
export const deleteAwarenessToolById = async (id) => {
  try {
    const response = await api.delete(`${awarnessToolsBaseUrl}/${id}`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Editor deleted Awarness tool successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error in deleting Awarness tool:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
