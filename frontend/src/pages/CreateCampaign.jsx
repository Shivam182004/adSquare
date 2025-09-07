import React, { useState, useRef } from 'react';
import { UploadCloud, Sparkles } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

const steps = [
  {
    title: 'Create Campaign',
    description: 'Name your campaign and set basic details',
  },
  {
    title: 'Create or Upload Ad',
    description: 'Upload your own ad or create one with our AI',
  },
  {
    title: 'Set Target Audience',
    description: 'Define who should see your ad',
  },
  {
    title: 'Launch & Monitor',
    description: 'Publish your ad and track its performance',
  },
];

export const CreateCampaign = () => {
  const [campaignName, setCampaignName] = useState('');
  const [touched, setTouched] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const isInvalid = touched && !campaignName.trim();
  const inputRef = useRef(null);

  const navigate = useNavigate();
  const location = useLocation();
  const { slot, screenId } = location.state || {};

  const validateCampaignName = () => {
    setTouched(true);
    if (!campaignName.trim()) {
      setShowPopup(true);
      return false;
    }
    return true;
  };

  // const handleContinue = () => {
  //   setTouched(true);
  //   if (campaignName.trim() && slot) {
  //     navigate("/create-ad", {
  //       state: {
  //         campaignName,
  //         screenId,
  //         slot,
  //       },
  //     });
  //   }
  // };
  const handleContinue = () => {
    setTouched(true);
    if (campaignName.trim() && slot) {
      navigate('/create-ad', {
        state: { campaignName, screenId, slot },
      });
    }
  };

  return (
    <div className="w-full max-w-8xl mx-auto flex flex-col justify-start items-center min-h-screen bg-gray-100 px-4 sm:px-6 lg:px-8 py-6 space-y-10 my-14 lg:space-y-16 lg:py-12">

      {/* Popup */}
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-40 z-50 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-lg max-w-sm w-full p-6 text-center">
            <h2 className="text-lg font-semibold mb-2">Create Campaign First</h2>
            <p className="text-sm text-gray-600 mb-4">
              Please create a campaign before uploading your ad.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowPopup(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  inputRef.current?.focus();
                  setTouched(true);
                  setShowPopup(false);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Create Campaign
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header & Campaign Input */}
      <div className="w-full space-y-6 lg:space-y-10">

        <div>
          <h1 className="text-2xl lg:text-4xl font-bold">Create New Campaign</h1>
          <p className="text-gray-700 text-sm sm:text-base lg:text-lg">
            Start by naming your campaign and choosing how to create your ad
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-5 lg:p-8 lg:rounded-2xl">
          <label className="block text-lg font-semibold mb-1">Campaign Name</label>
          <input
            ref={inputRef}
            type="text"
            value={campaignName}
            onChange={(e) => setCampaignName(e.target.value)}
            onBlur={() => setTouched(true)}
            placeholder="Enter a name for your campaign"
            className={`w-full px-4 py-2 border rounded-md focus:outline-none ${isInvalid
              ? 'border-red-500 focus:ring-red-500'
              : 'border-gray-300 focus:ring-blue-500'
              } focus:ring-1`}
          />
          {isInvalid && (
            <p className="text-sm text-red-600 mt-1">Campaign name is required</p>
          )}
          <button
            className={`w-full mt-4 py-2 rounded-md font-semibold text-white transition ${campaignName.trim()
              ? 'bg-blue-800 hover:bg-blue-700'
              : 'bg-blue-600 cursor-not-allowed'
              }`}
            onClick={handleContinue}
          >
            Continue
          </button>
        </div>
      </div>

      {/* Ad Creation Options */}
      <div className="w-full pb-5">

        <h2 className="text-xl lg:text-2xl font-semibold mb-4">Choose Ad Creation Method</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-8">
          {/* Upload Ad */}
          <div className="border rounded-lg p-4 lg:p-6 shadow-md text-center hover:shadow-lg transition lg:rounded-2xl">
            <div className="flex justify-center mb-2">
              <div className="bg-blue-100 rounded-full p-2">
                <UploadCloud className="w-5 h-5 text-blue-500" />
              </div>
            </div>
            <p className="font-semibold text-lg mb-1">Upload Your Ad</p>
            <p className="text-sm text-gray-500 mb-3">
              Upload your pre-designed image or video ad
            </p>
            <button
              className="text-blue-600 font-semibold text-md border-2 border-blue-500 w-full py-1 rounded-lg"
              onClick={() => {
                if (validateCampaignName()) {
                  alert('Proceeding to upload ad...');
                }
              }}
            >
              Upload Ad
            </button>
          </div>

          {/* AI Creator */}
          <div className="border rounded-lg p-4 lg:p-6 shadow-md text-center hover:shadow-lg transition lg:rounded-2xl">
            <div className="flex justify-center mb-2">
              <div className="bg-green-100 rounded-full p-2">
                <Sparkles className="w-5 h-5 text-green-500" />
              </div>
            </div>
            <p className="font-semibold text-lg mb-1">AI Ad Creator</p>
            <p className="text-sm text-gray-500 mb-3">
              Generate professional ads with AI using text prompts
            </p>
            <button
              className="text-blue-600 font-semibold text-md border-2 border-blue-500 w-full py-1 rounded-lg"
              onClick={() => {
                if (validateCampaignName()) {
                  alert('Proceeding to AI Ad creation...');
                }
              }}
            >
              Create with AI
            </button>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="w-full">

        <h2 className="text-xl lg:text-2xl font-semibold mb-4">How It Works</h2>
        <ol className="space-y-4 lg:space-y-6">
          {steps.map((step, index) => (
            <li key={index} className="flex items-start gap-4 lg:gap-6">
              <span className="w-8 h-8 lg:w-10 lg:h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-semibold text-base lg:text-lg">
                {index + 1}
              </span>
              <div>
                <p className="text-lg lg:text-xl font-semibold">{step.title}</p>
                <p className="text-gray-500 text-sm lg:text-base">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Support Box */}
      <div className="w-full text-center rounded-lg shadow p-6 lg:p-10 border border-gray-200">

        <h2 className="text-xl lg:text-2xl font-semibold mb-2">Need Help?</h2>
        <p className="text-gray-600 mb-4 lg:text-lg">
          Our team is available to assist you with creating effective ad campaigns
        </p>
        <button className="border border-blue-500 text-blue-600 font-medium py-2 px-4 lg:py-3 lg:px-6 rounded hover:bg-blue-50 transition">
          Contact Support
        </button>
      </div>
    </div>
  );
};
