import React, { useEffect, useState } from 'react';
import {CreateScreenModal} from '../admin-components/CreateScreenModal';
import { Search, Filter, ChevronDown, Grid, Plus } from 'lucide-react';
import {ScreenCard} from '../admin-components/ScreenCard';

const API_URL = import.meta.env.VITE_API_URL;

export const AdminDashboard = () => {
  const [screens, setScreens] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  useEffect(() => {
    const fetchScreens = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await fetch(`${API_URL}/api/v1/admin/get-all-screens`)
        if (!response.ok) {
          throw new Error('Failed to fetch screens')
        }
        const json = await response.json()
        const screensData = json.response?.data || []
        setScreens(screensData)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchScreens()
  }, [])

  

  return (
    <div className="min-h-screen bg-gray-950 p-24 flex flex-col gap-12">
      <div className='flex flex-row justify-between items-center '>
        <h1 className="text-5xl font-bold text-white">
          My Screens
        </h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-8 py-4 flex items-center gap-7 bg-blue-600 text-white rounded-md shadow-lg hover:bg-blue-700 transition transform hover:scale-105"
        >
          <Plus className="text-white mr-2" size={24} />
          Create Screen
        </button>
        {isModalOpen && (
          <CreateScreenModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
          />
        )}
      </div>

      {/* Loading and Error States */}
      {loading && (
        <p className="text-center text-gray-400 mb-4">
          Loading screens...
        </p>
      )}

      {error && (
        <p className="text-center text-red-600 mb-4">
          {error}
        </p>
      )}

      <div className="flex flex-wrap gap-4 p-5 border border-gray-700 rounded-lg bg-gray-800 shadow-lg">
        {/* Search Input */}
        <div className="relative w-full sm:w-1/2 lg:w-[48%]">
          <input
            type="text"
            placeholder="Search screens..."
            className="w-full pl-10 pr-4 py-3 rounded-md bg-gray-900 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
          />
          <div className="absolute left-3 top-3 text-gray-400">
            <Search size={20} />
          </div>
        </div>

        {/* Filter Dropdown */}
        <div className="relative w-full sm:w-1/4 lg:w-[22%] ml-10">
          <select
            className="w-full appearance-none bg-gray-900 text-white py-3 pl-10 pr-10 rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
          >
            <option>All Screens</option>
            <option>Available</option>
            <option>Unavailable</option>
          </select>

          {/* Left Icon (Filter) */}
          <div className="absolute inset-y-0 left-3 flex items-center text-gray-400">
            <Filter size={18} />
          </div>

          {/* Right Icon (Chevron) */}
          <div className="absolute inset-y-0 right-3 flex items-center text-gray-400">
            <ChevronDown size={18} />
          </div>
        </div>

        {/* Sort Dropdown */}
        <div className="relative w-full sm:w-1/4 lg:w-[22%]">
          <select
            className="w-full appearance-none bg-gray-900 text-white py-3 pl-10 pr-10 rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
          >
            <option>Sort by Name</option>
            <option>Sort by Date</option>
          </select>
          <div className="absolute inset-y-0 left-3 flex items-center text-gray-400">
            <Grid size={18} />
          </div>
          <div className="absolute inset-y-0 right-3 flex items-center text-gray-400">
            <ChevronDown size={18} />
          </div>
        </div>
      </div>

      {/* No Screens Found */}
      {!loading && !error && screens.length === 0 && (
        <div className="text-center text-gray-300">
          <p className="mb-6 text-lg">No screens found.</p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          >
            Create Screen
          </button>
        </div>
      )}

      {/* Screens List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
        {screens.map((screen) => (
          <ScreenCard key={screen.screenId || screen.name} screen={screen} />
        ))}
      </div>
    </div>
  )
}


