import { baseUrl } from "../utils/localization";
import { api, apiWithoutAuth } from "./api_config";
const eventBaseUrl = `${baseUrl}/events`;

// Get all events
export const getAllEvents = async () => {
  try {
    const response = await apiWithoutAuth.get(`${eventBaseUrl}/`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get all events",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting events:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
// Get all filtered - paginated events
export const getAllPaginatedFilteredEvents = async (params = {}) => {
  try {
    // Default parameters
    const defaultParams = {
      page: 1,
      limit: 10,
      search: "",
      category: "",
      status: "",
    };
    const queryParams = { ...defaultParams, ...params };

    const response = await apiWithoutAuth.get(
      `${eventBaseUrl}/filtered-events`,
      {
        params: queryParams,
      }
    );
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get all events",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting events:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
// Get all events categories
export const getAllEventPossibleCategories = async () => {
  try {
    const response = await apiWithoutAuth.get(`${eventBaseUrl}/categories`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get all events categories",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting events:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
// Get all events statuses
export const getAllEventssStatuses = async () => {
  try {
    const response = await apiWithoutAuth.get(`${eventBaseUrl}/statuses`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get all event statuses",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting events:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
// Get all events that user register in

export const getAllRegisterUsersInCertainEvent = async (id) => {
  try {
    const response = await api.post(`${eventBaseUrl}/${id}/registered-users`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get all events",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting events:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
// Get all events according to status
export const getAllEventsAccordingToStatus = async (statuses) => {
  try {
    const response = await apiWithoutAuth.post(
      `${eventBaseUrl}/status`,
      statuses
    );
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get all events",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting events:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
// Get all events
export const getAllEventsDatesInEachTargetGroup = async () => {
  try {
    const response = await apiWithoutAuth.get(`${eventBaseUrl}/target-groups`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get all events",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting events:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// get event by id
// export const getEventById = async (id) => {
//   try {
//     const response = await api.get(`${eventBaseUrl}/${id}`);
//     const dataReturned = {
//       data: response.data,
//       status: response.status,
//       message: "Get Event",
//     };
//     return dataReturned;
//   } catch (error) {
//     console.error(
//       "Error getting to event:",
//       error.response ? error.response : error.message
//     );
//     throw error;
//   }
// };

// Editor Creates New Event
export const createNewEvent = async (eventData) => {
  for (let [key, value] of eventData.entries()) {
    console.log(key, value);
  }
  try {
    // Set proper headers for FormData
    const config = {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    };
    const response = await api.post(`${eventBaseUrl}/`, eventData, config);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Event created successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error creating events:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

//Editor edits certain event Info
export const editEventInfo = async (id, eventData) => {
  try {
    const response = await api.patch(`${eventBaseUrl}/${id}`, eventData);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Event updated successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error updating event:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// /**
//  * Edit an existing event
//  * @param {string} eventId - The ID of the event to edit
//  * @param {FormData} formData - FormData containing event details and files
//  * @returns {Promise} API response
//  */
// export const editEvent = async (eventId, formData) => {
//   try {
//     const response = await api.patch(`/events/${eventId}`, formData, {
//       headers: {
//         "Content-Type": "multipart/form-data",
//       },
//     });
//     return response;
//   } catch (error) {
//     console.error("Error editing event:", error);
//     throw error;
//   }
// };
/**
 * Get event by ID for editing
 * @param {string} eventId - The ID of the event to fetch
 * @returns {Promise} API response with event data
 */
export const getEventById = async (eventId) => {
  try {
    const response = await api.get(`/events/${eventId}`);
    return response;
  } catch (error) {
    console.error("Error fetching event:", error);
    throw error;
  }
};

/**
 * Add images to event
 */
export const addImagesToEvent = async (eventId, formData) => {
  try {
    const response = await api.patch(
      `${eventBaseUrl}/${eventId}/add-image`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return {
      data: response.data,
      status: response.status,
      message: "Images added to event successfully",
    };
  } catch (error) {
    console.error(
      "Error adding images to event:",
      error.response?.data || error.message
    );
    throw error;
  }
};

/**
 * Remove images from event
 */

export const removeImagesFromEvent = async (
  eventId,
  imagePaths,
  newCoverIndex = null
) => {
  try {
    const response = await api.delete(
      `${eventBaseUrl}/${eventId}/delete-image`,
      {
        data: { imagePaths, newCoverIndex },
      }
    );
    return {
      data: response.data,
      status: response.status,
      message: "Images removed from event successfully",
    };
  } catch (error) {
    console.error(
      "Error removing images from event:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// Editor deletes event
export const deleteEventById = async (id) => {
  try {
    const response = await api.delete(`${eventBaseUrl}/${id}`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Editor deleted event successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error in deleting events:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// User registers in an Event
export const eventRegister = async (id) => {
  try {
    const response = await api.patch(`${eventBaseUrl}/${id}/register`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "User registers in an event successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error registering in events:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// User checks if registered in an event
export const checkUserEventRegister = async (id) => {
  try {
    const response = await api.get(`${eventBaseUrl}/${id}/check-register`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "User checks successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error checking registration:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
