import { baseUrl } from "../utils/localization";
import { api, apiWithoutAuth } from "./api_config";
const countryBaseUrl = `${baseUrl}/country`;

// Get all countries
export const getAllCountries = async () => {
  try {
    const response = await apiWithoutAuth.get(`${countryBaseUrl}/`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get all countries",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting countries:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// get country by id
export const getCountryById = async (id) => {
  try {
    const response = await apiWithoutAuth.get(`${countryBaseUrl}/${id}`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Get country by id",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error getting country:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor Creates New country
export const createNewCountry = async (countryData) => {
  try {
    const response = await api.post(`${countryBaseUrl}/`, countryData);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Country created successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error creating country:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};

// Editor deletes country
export const deleteCountryById = async (id) => {
  try {
    const response = await api.delete(`${countryBaseUrl}/${id}`);
    const dataReturned = {
      data: response.data,
      status: response.status,
      message: "Editor deleted country successfully",
    };
    return dataReturned;
  } catch (error) {
    console.error(
      "Error in deleting country:",
      error.response ? error.response : error.message
    );
    throw error;
  }
};
