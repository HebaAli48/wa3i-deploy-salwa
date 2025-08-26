import { baseUrl } from "../utils/localization";
import { api, apiWithoutAuth } from "./api_config";
import axios from "axios";
const userBaseUrl = `${baseUrl}/users`;

// Register new user with authorization token
export const registerNewUser = async (userData) => {
  try {
    const response = await apiWithoutAuth.post(`${userBaseUrl}/`, userData, {
      headers: {
        "Content-Type": "multipart/form-data", // Required for file uploads
      },
    });
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "User registration successful",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error registering user:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// User login
export const loginUser = async (credentials) => {
  try {
    const response = await apiWithoutAuth.post(
      `${userBaseUrl}/login`,
      credentials
    );
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "User login successful",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error logging in user:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// get All users
export const getAllUsers = async (params = {}) => {
  // console.log("🚀 ~ getAllUsers ~ params:", params);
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

  try {
    const response = await api.get(`${userBaseUrl}`, {
      params: queryParams,
    });
    // console.log("🚀 ~ getAllUsers ~ response:", response);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "all users are returned successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting users:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
// Get all users statuses
export const getAllUserStatuses = async () => {
  try {
    const response = await apiWithoutAuth.get(`${userBaseUrl}/statuses`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get all users statuses",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting users:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// get user Info
export const getUserInfo = async (id) => {
  try {
    const response = await api.get(`${userBaseUrl}/${id}/user-info`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get User Profile",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting to user profile:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// upload user profile picture
export const userUploadProfilePicture = async (id, token, formData) => {
  console.log("🚀 ~ userUploadProfilePicture ~ formData:", formData);

  try {
    const response = await axios.patch(
      `${userBaseUrl}/${id}/profile_pic`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data", // Required for file uploads
          Authorization: token,
        },
      }
    );
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "User profile picture successfully uploaded",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error uploading user profile picture:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// edit user Info
export const editUserInfo = async (id, userData) => {
  try {
    const response = await api.patch(`${userBaseUrl}/${id}`, userData);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "User Profile updated successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error in editing user profile:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// User change his password
export const userChangePassword = async (id, userData) => {
  try {
    const response = await api.patch(
      `${userBaseUrl}/${id}/change_password`,
      userData
    );
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "User changed his password successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error in changing password:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// User check link validty to reset password from link
export const checkExpiryOfLinkSent = async (token) => {
  try {
    const response = await apiWithoutAuth.post(
      `${userBaseUrl}/check-expiry`,
      token
    );
    return response;
  } catch (error) {
    console.error(
      "Error in checking:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// User forget password , will request reset mail
export const userForgetPassword = async (newResetData) => {
  console.log("🚀 ~ userForgetPassword ~ userForgetPassword:", newResetData);

  try {
    const response = await apiWithoutAuth.post(
      `${userBaseUrl}/forget-password`,
      newResetData
    );
    const dataReturned = {
      data: response.data,
      status: response.status,
      meesage: "Link has been sent ",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error in resetting password:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
// User send reset password  link to his email
export const resetUPasswordFromLink = async (newResetData) => {
  try {
    const response = await apiWithoutAuth.post(
      `${userBaseUrl}/reset-password-link`,
      newResetData
    );
    const dataReturned = {
      data: response.data,
      status: response.status,
      meesage: "User password has been reset",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error in resetting password:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
// User reset password
export const resetUPassword = async (allData) => {
  try {
    const response = await apiWithoutAuth.post(
      `${userBaseUrl}/reset-password`,
      allData
    );
    const dataReturned = {
      data: response.data,
      status: response.status,
      meesage: "User password has been reset",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error in resetting password:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

/*************************************************** Admin ********************************************************/
// Admin update user role
export const adminChangeUserRole = async (id, roleId) => {
  try {
    const response = await api.patch(`${userBaseUrl}/change_role/${id}`, {
      roleId,
    });
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Admin Changed user role successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error in admin changing user role:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Admin delete user
export const adminChangeUserStatus = async (id) => {
  try {
    const response = await api.get(`${userBaseUrl}/change-status/${id}`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Admin deleted user successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error in deleting user:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
// Admin change user password
export const adminChangeUserPassword = async (id, userData) => {
  // console.log("🚀 ~ adminChangeUserPassword ~ userData:", userData);
  try {
    const response = await api.patch(
      `${userBaseUrl}/change_user_password/${id}`,
      userData
    );
    console.log("🚀 ~ adminChangeUserPassword ~ response:", response);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Admin deleted user successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error in deleting user:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
