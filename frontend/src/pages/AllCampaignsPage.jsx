import React, { useEffect, useState } from 'react';
import { getAllCampaigns } from '../services/campaginService';
import { Calendar, MapPin, Package } from "lucide-react";
import { useNavigate } from 'react-router-dom';

const AllCampaignsPage = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [activeTab, setActiveTab] = useState('All');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCampaigns = async () => {
      const data = await getAllCampaigns();
      setCampaigns(data);
    };
    fetchCampaigns();
  }, []);

  const handleOnClick = () => {
    navigate('/create-ad');
  };

  const handleOnClickCard = () => {
    navigate(`/campaign/${id}`);
  };

  const tabs = ['All', 'Active', 'Scheduled', 'Completed'];

  const filteredCampaigns =
    activeTab === 'All'
      ? campaigns
      : campaigns.filter((c) => c.status.toLowerCase() === activeTab.toLowerCase());

  return (
    <div className="bg-gray-50 min-h-screen mt-16 mb-16">
      {/* Responsive container for desktop padding */}
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-xl font-semibold text-gray-800 mb-2 border-b py-2">
          <div className="flex items-center justify-between space-x-4 pr-4 pb-2">
            <span className='text-2xl'>My Campaigns</span>
            <button
              onClick={handleOnClick}
              className="text-blue-600 h-8 w-8 flex items-center justify-center rounded-full text-3xl font-extrabold"
            >
              +
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b mb-4 py-2 space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`pb-2 font-medium ${activeTab === tab
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-blue-600'
                }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Campaign Cards */}
        <div className="space-y-4">
          {filteredCampaigns.length > 0 ? (
            filteredCampaigns.map((campaign) => (
              <div
                key={campaign.id}
                onClick={handleOnClickCard}
                className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col gap-3"
              >
                {/* Header Row */}
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold text-lg text-gray-800">{campaign.title}</h3>
                  <div className='flex gap-1'>
                    <span
                      className={`text-sm font-medium py-0.5 px-2 rounded-md ${campaign.status === 'Active'
                        ? 'bg-green-100 text-green-700'
                        : campaign.status === 'Scheduled'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-gray-100 text-gray-700'
                        }`}
                    >
                      {campaign.status}
                    </span>
                    <span className="text-blue-600 font-bold text-sm">
                      {campaign.amount}
                    </span>
                  </div>
                </div>

                {/* Ad Type + Info */}
                <div className="flex flex-row gap-5">
                  {/* Ad Type Badge */}
                  <div className="flex items-end justify-end">
                    <div className="bg-gray-500 text-white px-2 rounded">
                      {campaign.adType}
                    </div>
                  </div>

                  {/* Date and Location Info */}
                  <div className="text-md text-gray-600 space-y-1 w-full">
                    <div className="flex items-start space-x-1">
                      <Calendar size={14} className="text-gray-500 mt-0.5" />
                      <span>{campaign.dateRange}</span>
                    </div>
                    <div className="flex items-start space-x-1">
                      <MapPin size={14} className="text-gray-500 mt-0.5" />
                      <span className="break-words whitespace-normal">{campaign.locations}</span>
                    </div>
                    <div className="flex items-start space-x-1">
                      <Package size={14} className="text-gray-500 mt-0.5" />
                      <span>{campaign.bookings} bookings</span>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex justify-between text-sm text-gray-700 font-medium mt-3 pt-2 border-t-2 px-2 divide-x-2">
                  <div className="flex-1 flex flex-col items-center gap-1">
                    <div>{campaign.stats.impressions.toLocaleString()}</div>
                    <div className="text-xs text-gray-500">Impressions</div>
                  </div>
                  <div className="flex-1 flex flex-col items-center gap-1">
                    <div>{campaign.stats.plays.toLocaleString()}</div>
                    <div className="text-xs text-gray-500">Plays</div>
                  </div>
                  <div className="flex-1 flex flex-col items-center gap-1">
                    <div>{campaign.stats.peakViews.toLocaleString()}</div>
                    <div className="text-xs text-gray-500">Peak Views</div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 text-sm">No campaigns found.</p>
          )}
        </div>

      </div>
    </div>
  );
};

export default AllCampaignsPage;
