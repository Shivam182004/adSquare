import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;
// Example: VITE_API_URL=http://localhost:8080/api

export const saveInterestedPerson = async (data) => {
  try {
    console.log("BODY SENT:", data);
    const response = await axios.post(`${API_URL}/api/interested`, data, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (error) {
    console.error("Error saving interested person:", error);
    throw error;
  }
};
