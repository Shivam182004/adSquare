import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;

export const fetchUserProfile = async (token) => {
  if (!token) {
    throw new Error('No token provided');
  }
  try {
    const response = await axios.get(`${API_URL}/api/v1/auth/get-user`, {
      headers: {
        Authorization: token,
      },
    });
    return response.data.response.data; 
  } catch (error) {
    console.error('Error fetching user profile:', error);
    throw error;
  }
};