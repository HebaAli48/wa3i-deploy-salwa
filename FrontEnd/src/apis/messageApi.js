import { baseUrl } from "../utils/localization";
import { api, apiWithoutAuth } from "./api_config";
const messageBaseUrl = `${baseUrl}/message`;

// Get all messages
export const getAllmessages = async () => {
  try {
    const response = await api.get(`${messageBaseUrl}/`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get all messages",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting messages:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// get message by id
export const getMessageById = async (id) => {
  try {
    const response = await api.get(`${messageBaseUrl}/${id}`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get message by id",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting message:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor Creates New message
const token = localStorage.getItem("token");

export const createNewMessage = async (messageData) => {
  const payload = {
    content: messageData.content,
  };

  console.log("🚀 ~ createNewMessage ~ token:", token);
  if (!token) {
    // Guest user – add required fields
    payload.firstName = messageData.firstName;
    payload.lastName = messageData.lastName;
    payload.email = messageData.email;
  }

  const client = token ? api : apiWithoutAuth;

  const response = await client.post(`/messages/`, payload);
  return {
    data: response.data,
    status: response.status,
    message: "Message created successfully",
  };
};

// Admin deletes message
export const deleteMessageById = async (id) => {
  try {
    const response = await api.delete(`${messageBaseUrl}/${id}`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Admin deleted message successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error in deleting message:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
