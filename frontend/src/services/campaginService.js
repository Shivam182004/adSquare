import axios from 'axios';
import mockCampaigns from "../utils/campaigns.json";


// Fetch all campaigns
export const getAllCampaigns = async () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockCampaigns), 500);
  });
};

// Search campaigns by title or location
export const searchActiveCampaigns = async (query) => {
  const campaigns = await getAllCampaigns();
  return campaigns.filter(
    (campaign) =>
      campaign.title.toLowerCase().includes(query.toLowerCase()) ||
      campaign.locations.toLowerCase().includes(query.toLowerCase())
  );
};

export const getActiveCampaigns = async () => {
  const campaigns = await getAllCampaigns();
  return campaigns.filter((campaign) => campaign.status === "active");
};


export const getAllCampaignsbyMail = async (email) => {
  try {
    const response = await axios.get('http://localhost:8080/api/v1/bookings/get-bookings', {
      params: { email }
    });
    
    if (response.status !== 200) {
      throw new Error("Failed to fetch campaigns");
    }
    return response.data.response.data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};


// async function testGetAllCampaigns() {
//  try{const campaigns = await getAllCampaignsbyMail("palakmathanker603@gmail.com");
//   console.log("Campaign console data",campaigns.response.data);
// }catch(error){
//     console.error("Error fetching campaigns:", error.message);
// }} 

// testGetAllCampaigns();