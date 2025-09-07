
import axios from "axios";

// const API_URL = "http://localhost:8080/api/v1/admin/get-all-screens";
const API_URL = import.meta.env.VITE_API_URL;
export const getAllScreens = async () => {
    try {
        const res = await axios.get(`${API_URL}/api/v1/admin/get-all-screens`);
        return res.data.response?.data || [];
    } catch (err) {
        console.error("Error fetching screens:", err);
        return [];
    }
};
