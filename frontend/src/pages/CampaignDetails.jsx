import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Calendar, MapPin } from "lucide-react";

export default function CampaignDetails() {
  const { id } = useParams();
  const [campaign, setCampaign] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCampaign() {
      try {
        const response = await fetch(`/api/campaigns/${id}`);
        const data = await response.json();
        setCampaign(data);
      } catch (error) {
        console.error("Failed to load campaign", error);
      } finally {
        setLoading(false);
      }
    }

    fetchCampaign();
  }, [id]);

  if (loading) return <p className="p-4">Loading...</p>;
  if (!campaign) return <p className="p-4 text-red-500">Campaign not found.</p>;

  return (
      <div className="p-4 space-y-4 bg-white min-h-screen">
      {/* Header */}
      <div className="flex items-center space-x-2">
        <button className="text-lg">←</button>
        <h1 className="text-xl font-semibold">Campaign Details</h1>
      </div>

      {/* Title and Status */}
      <div className="space-y-1">
        <div className="flex items-center space-x-2">
          <h2 className="text-lg font-bold">Summer Sale Promotion</h2>
          <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-0.5 rounded">
            Active
          </span>
        </div>
        <div className="flex items-center text-sm text-gray-500 space-x-2">
          <Calendar className="w-4 h-4" />
          <span>1 Jun 2023 - 16 Jun 2023</span>
        </div>
      </div>

      {/* Ad Preview */}
      <div className="bg-gray-50 border rounded-lg p-4">
        <div className="h-32 bg-white border border-dashed rounded-lg flex items-center justify-center text-gray-400">
          Ad Preview
        </div>
        <div className="mt-2 bg-gray-600 text-white text-sm text-center py-1 rounded">
          Video Ad • 30s
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="bg-gray-50 border rounded-lg p-4">
        <h3 className="font-semibold mb-2">Performance Metrics</h3>
        <div className="flex justify-between text-center">
          <div>
            <p className="text-lg font-bold">25,000</p>
            <p className="text-sm text-gray-500">Impressions</p>
          </div>
          <div>
            <p className="text-lg font-bold">120</p>
            <p className="text-sm text-gray-500">Plays</p>
          </div>
          <div>
            <p className="text-lg font-bold">15,000</p>
            <p className="text-sm text-gray-500">Peak Views</p>
          </div>
        </div>
      </div>

      {/* Bookings */}
      <div className="bg-gray-50 border rounded-lg p-4 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold">Bookings</h3>
          <p className="text-sm font-medium text-blue-600">Total: ₹45,000</p>
        </div>

        {/* Booking Item */}
        <div className="border rounded-lg p-3 space-y-2">
          <div className="flex justify-between items-center">
            <p className="font-semibold">Treasure Island Mall LED</p>
            <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-0.5 rounded">
              confirmed
            </span>
          </div>
          <div className="flex items-center text-sm text-gray-500 space-x-3">
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>2023-06-01</span>
            </div>
            <span>10:00 - 14:00</span>
            <div className="flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <span>Indore</span>
            </div>
          </div>
          <p className="text-blue-600 font-medium text-right">₹15,000</p>
        </div>

        {/* Booking Item */}
        <div className="border rounded-lg p-3 space-y-2">
          <div className="flex justify-between items-center">
            <p className="font-semibold">Rajwada Square Display</p>
            <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-0.5 rounded">
              confirmed
            </span>
          </div>
          <div className="flex items-center text-sm text-gray-500 space-x-3">
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>2023-06-02</span>
            </div>
            <span>16:00 - 20:00</span>
            <div className="flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <span>Indore</span>
            </div>
          </div>
          <p className="text-blue-600 font-medium text-right">₹20,000</p>
        </div>
      </div>
    </div>
  );
}

