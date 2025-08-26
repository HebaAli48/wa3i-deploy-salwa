import { baseUrl } from "../utils/localization";
import { api, apiWithoutAuth } from "./api_config";
const impTopicGroupBaseUrl = `${baseUrl}/important-topic-groups`;

// Get all important topic groups
export const getAllCategoriesOfImportantTopicGroups = async () => {
  try {
    const response = await apiWithoutAuth.get(
      `${impTopicGroupBaseUrl}/categories`
    );
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get all categories of important topic groups",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting important topic groups:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
// Get all important topic groups
export const getAllImportantTopicGroups = async () => {
  try {
    const response = await apiWithoutAuth.get(`${impTopicGroupBaseUrl}/`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get all important topic groups",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting important topic groups:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// get important topic group by id
export const getImportantTopicGroupById = async (id) => {
  try {
    const response = await api.get(`${impTopicGroupBaseUrl}/${id}`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get important topic group by id",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting important topic group:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// get important topic group by category
export const getImportantTopicGroupByCategory = async () => {
  try {
    const response = await api.post(`${impTopicGroupBaseUrl}/category`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get important topic group by category",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting important topic group:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// get important topic group by category and targetgroup
export const getAllImportantTopicGroupByCategoryAndTargetGroup = async () => {
  try {
    const response = await api.post(
      `${impTopicGroupBaseUrl}/category-target-group`
    );
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get important topic group by category and targetgroup",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting important topic group:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor Creates New important topic group
export const createNewImportantTopicGroup = async (impTopicGroupData) => {
  try {
    const response = await api.post(
      `${impTopicGroupBaseUrl}/`,
      impTopicGroupData
    );
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Important Topic Group Data created successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error creating Important Topic Group:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor edits New important topic group info
export const editImportantTopicGroupInfo = async (id, impTopicGroupData) => {
  try {
    const response = await api.patch(
      `${impTopicGroupBaseUrl}/${id}`,
      impTopicGroupData
    );
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Important Topic Group Data edited successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error editing Important Topic Group:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
//Editor adds logo to certain event
export const editImportantTopicGroupLogo = async (id, logo) => {
  try {
    const response = await api.patch(
      `${impTopicGroupBaseUrl}/${id}/logo`,
      logo
    );
    const dataReturned = {
      data: response.data,
      status: response.status,
      message:
        "The logo has been added to the important topic group successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error adding logo to important topic group:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor deletes important topic group
export const deleteImportantTopicGroupById = async (id) => {
  try {
    const response = await api.delete(`${impTopicGroupBaseUrl}/${id}`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Editor deleted important topic group successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error in deleting important topic group:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
