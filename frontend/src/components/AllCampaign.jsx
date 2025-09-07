import React, { useEffect, useState } from 'react';
import { getAllCampaigns } from '../services/campaginService';

const AllCampaigns = ({ showTabs = true, defaultTab = "All" }) => {
  const [campaigns, setCampaigns] = useState([]);
  const [selectedTab, setSelectedTab] = useState(defaultTab);

  useEffect(() => {
    const fetchCampaigns = async () => {
      const data = await getAllCampaigns();
      setCampaigns(data);
    };
    fetchCampaigns();
  }, []);

  const handleTabClick = (tab) => {
    setSelectedTab(tab);
  };

  const getStatusColor = (status) => {
    const colors = {
      Active: 'bg-emerald-100 text-emerald-800',
      Scheduled: 'bg-amber-100 text-amber-800',
      Completed: 'bg-blue-100 text-blue-800',
      All: 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <section className="p-4 bg-white rounded-xl">
      {/* Minimal Tab Navigation */}
      {showTabs && (
        <div className="flex space-x-1 mb-4">
          {["All", "Active", "Scheduled", "Completed"].map((tab) => (
            <button
              key={tab}
              className={`py-1.5 px-3 text-xs font-medium rounded-full transition-all duration-200 ${selectedTab === tab
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-gray-500 hover:text-indigo-500 hover:bg-gray-50"
                }`}
              onClick={() => handleTabClick(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      )}

      {/* Compact Horizontal Scroll Cards */}
      {campaigns.length > 0 ? (
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
          {campaigns
            .filter((campaign) => selectedTab === "All" || campaign.status === selectedTab)
            .map((campaign) => (
              <div
                key={campaign.id}
                className="group relative bg-white p-3 rounded-lg border border-gray-100 hover:border-gray-200 transition-all duration-200 flex-shrink-0 w-64"
              >
                {/* Status Badge */}
                <div className={`absolute top-2 right-2 text-[10px] font-medium px-1.5 py-0.5 rounded-full ${getStatusColor(campaign.status)}`}>
                  {campaign.status}
                </div>

                <h4 className="text-sm font-semibold text-gray-800 pr-8 truncate">{campaign.title}</h4>

                {/* Compact Metadata */}
                <div className="flex items-center mt-1.5 text-xs text-gray-500">
                  <svg className="w-3 h-3 mr-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="truncate">{campaign.dateRange}</span>
                </div>

                <div className="flex items-center mt-1 text-xs text-gray-500">
                  <svg className="w-3 h-3 mr-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="truncate">{campaign.locations}</span>
                </div>

                {/* Mini Stats */}
                <div className="grid grid-cols-3 gap-1 mt-3 text-center">
                  <div className="bg-indigo-50 rounded p-1">
                    <div className="text-[10px] text-indigo-600">Impressions</div>
                    <div className="text-xs font-medium text-gray-800">{campaign.stats.impressions}</div>
                  </div>
                  <div className="bg-emerald-50 rounded p-1">
                    <div className="text-[10px] text-emerald-600">Plays</div>
                    <div className="text-xs font-medium text-gray-800">{campaign.stats.plays}</div>
                  </div>
                  <div className="bg-amber-50 rounded p-1">
                    <div className="text-[10px] text-amber-600">Peak Views</div>
                    <div className="text-xs font-medium text-gray-800">{campaign.stats.peakViews}</div>
                  </div>
                </div>

                {/* Compact Footer */}
                <div className="flex justify-between items-center mt-3 pt-2 border-t border-gray-100">
                  <span className={`text-[10px] px-1.5 rounded-full ${getStatusColor(campaign.adType)}`}>
                    {campaign.adType}
                  </span>
                  <div className="text-right">
                    <div className="text-[10px] text-gray-500">{campaign.bookings} bookings</div>
                    <div className="text-sm font-bold text-indigo-600 mt-1">{campaign.amount}</div>
                  </div>
                </div>
              </div>
            ))}
        </div>
      ) : (
        <div className="text-center py-6">
          <svg className="mx-auto h-8 w-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No campaigns found</h3>
          <p className="mt-1 text-xs text-gray-500">Create your first campaign to get started</p>
        </div>
      )}
    </section>
  );
};

export default AllCampaigns;