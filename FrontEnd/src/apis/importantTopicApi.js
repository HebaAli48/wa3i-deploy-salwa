import { baseUrl } from "../utils/localization";
import { api, apiWithoutAuth } from "./api_config";
const impTopicBaseUrl = `${baseUrl}/important-topics`;

// Get all important topics with pagination and filtering
export const getAllImportantTopics = async (params = {}) => {
  try {
    // Default parameters
    const defaultParams = {
      page: 1,
      limit: 10,
      search: "",
      category: "",
      status: "",
    };

    // Merge default params with provided params
    const queryParams = { ...defaultParams, ...params };

    // Make the API call
    const response = await api.get(`${impTopicBaseUrl}/`, {
      params: queryParams,
    });

    // Standardized response format
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get all important topic groups",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting important topics:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
// Get all important topics categories
export const getAllImportantTopicsCategories = async () => {
  try {
    const response = await apiWithoutAuth.get(`${impTopicBaseUrl}/categories`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get all important topic categories",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting important topics:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
// Get all important topics statuses
export const getAllImportantTopicsStatuses = async () => {
  try {
    const response = await apiWithoutAuth.get(`${impTopicBaseUrl}/statuses`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get all important topic statuses",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting important topics:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// get important topic by id
export const getImportantTopicById = async (id) => {
  try {
    const response = await apiWithoutAuth.get(`${impTopicBaseUrl}/${id}`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get important topic by id",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting important topic:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// get important topics by category
export const getAllImportantTopicsByCategory = async (params) => {
  try {
    const requestBody = {
      category: params.category,
      page: params.page || 1,
      limit: params.limit || 4,
    };

    const response = await apiWithoutAuth.post(
      `${impTopicBaseUrl}/category`,
      requestBody
    );

    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get important topics by category with pagination",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting important topics:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// get important topics by category and targetgroup and important target group
export const getAllImportantTopicsByCategoryTargetGroupAndImportantTopicGroup =
  async () => {
    try {
      const response = await api.post(
        `${impTopicBaseUrl}/category-target-group-important-topic-group`
      );
      const dataReturned = {
        data: response.data,
        status: response.status,
        message:
          "Get important topics by category, targetgroup and important target group",
      };
      return dataReturned;
    } catch (error) {
      console.error(
        "Error getting important topics:",
        error.response ? error.response : error.message
      );
      throw error;
    }
  };

// get important topics by important topic group
export const getAllImportantTopicsByImportantTopicsGroup = async () => {
  try {
    const response = await api.post(`${impTopicBaseUrl}/important-topic-group`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get important topics by important target group",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting important topics:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor Creates New important topic
export const createNewImportantTopic = async (impTopicData) => {
  try {
    // Set proper headers for FormData
    const config = {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    };

    const response = await api.post(
      `${impTopicBaseUrl}/`,
      impTopicData,
      config
    );
    console.log("🚀 ~ createNewImportantTopic ~ response:", response);

    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Important Topic Data created successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error creating Important Topic:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor edits New important topic info
// API function to edit important topic
export const editImportantTopicInfo = async (id, impTopicData) => {
  const config = {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  };

  try {
    const response = await api.patch(
      `${impTopicBaseUrl}/${id}`,
      impTopicData,
      config
    );

    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Important Topic Data edited successfully",
    };

    return dataReturned;
  } catch (error) {
    console.error(
      "Error editing Important Topic:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Change status of  important topic

export const toggleImportantTopicStatusById = async (id) => {
  try {
    const response = await api.get(`${impTopicBaseUrl}/change-status/${id}`);

    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Important Topic Data edited successfully",
    };

    return dataReturned;
  } catch (error) {
    console.error(
      "Error editing Important Topic:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
