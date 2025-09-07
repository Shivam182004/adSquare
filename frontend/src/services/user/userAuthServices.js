import axios from 'axios';
import config from '../../utils/config';

const API_URL = import.meta.env.VITE_API_URL;
export const authService = {
  completeSignup: async (userData) => {
    console.log("sign-up userData", userData);
    try {
      const response = await axios.post(`${API_URL}/api/v1/auth/signup`, userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  sendEmailOtp: async (email) => {
    try {
      const response = await axios.post(`${API_URL}/api/v1/auth/send-email-otp`, { email });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  verifyEmailOtp: async ({ email, otp }) => {
    console.log("email, otp", email, otp);

    const response = await axios.post(`${API_URL}/api/v1/auth/verify-email-otp`, {
      email,
      otp,
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  }
};