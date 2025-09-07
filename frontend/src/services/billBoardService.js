import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const getBillboards = async (token) => {
  if (!token) {
    throw new Error('No token provided');
  }
  const response = await fetch(`${API_URL}/api/v1/bookings/get-screens`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: token,
    },
  });
  if (!response.ok) {
    const errorBody = await response.text(); 
    console.error("Failed to fetch billboards:", errorBody);
    throw new Error('Failed to fetch billboards');
  }
  const data = await response.json();
  return data;
};

export const searchBillboards = async (query, token) => {
  const data = await getBillboards(token);
  const billboards = data.response?.data || [];
  const normalizedQuery = query.trim().toLowerCase();
  return billboards.filter((billboard) => {
    const title = billboard.name?.toLowerCase() || "";
    const location = billboard.location_name?.toLowerCase() || "";
    return (
      title.includes(normalizedQuery) ||
      location.includes(normalizedQuery)
    );
  });
};


export const bookSlotWithAd = async ({ token, campaignName, screenId, slotId, adImage }) => {
    
  if (!token) throw new Error('Missing auth token');

  const formData = new FormData();
  formData.append('campaignName', campaignName);
  formData.append('screenId', screenId);
  formData.append('slotId', slotId);
  formData.append('adDetails', 'Testing'); 
  formData.append('adImage', adImage);

  const response = await axios.post(`${API_URL}/api/v1/bookings/book-slot`, formData, {
    headers: {
      Authorization: token,
    },
    params: { screenId, slotId },
  });

  return response.data;
};

