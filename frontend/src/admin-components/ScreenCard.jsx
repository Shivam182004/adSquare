import React, { useState } from 'react';
import { ChevronDown, Trash2, Plus } from 'lucide-react';
import CreateSlotModal from './CreateSlotModal';
import { use } from 'react';
import ScreenDetailModal from './ScreenDetailModal';

export const ScreenCard = ({ screen }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [screenId, setScreenId] = useState(screen.screenId);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  return (

    <div
      className={`rounded-lg shadow-lg transition cursor-pointer border-t-8 ${screen.is_available ? 'border-green-500' : 'border-red-500'
        } bg-gray-900 flex flex-col`}
      title={screen.description || ''}
    >
      <div className="w-full p-5 shadow-lg " style={{ height: '200px' }}>
        <img
          src={screen.photoUrl || '/vite.svg'}
          alt={screen.name}
          className="w-full h-full object-cover rounded-lg "
        />
      </div>

      {/* Card content */}
      <div className="p-6 flex-1">
        <h2 className="text-xl font-semibold text-white mb-2 truncate">
          {screen.name}
        </h2>

        <div className="min-h-[1.25rem] mb-1">
          {screen.description && (
            <p className="text-gray-400 text-sm">{screen.description}</p>
          )}
        </div>

        <div className="flex flex-row justify-center items-center mt-7">
          <p className="text-sm text-gray-500 mb-1 w-full">
            Location:{' '}
            <span className="font-medium text-gray-300">
              {screen.location_name || 'N/A'}
            </span>
          </p>
          <div
            className={`inline-block px-3 py-1 text-xs font-semibold rounded-full mt-2 ${screen.is_available
              ? 'bg-green-800 text-green-300'
              : 'border border-red-500 text-red-400'
              }`}
          >
            {screen.is_available ? 'Available' : 'Unavailable'}
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex justify-between items-center px-6 py-4 bg-gray-800 border-t border-gray-700 mt-auto rounded-b-lg">
        <button
          onClick={() => setIsDetailModalOpen(true)}
          className="text-white font-medium hover:underline cursor-pointer">
          View Details
        </button>
        <ScreenDetailModal isOpen={isDetailModalOpen} onClose={() => setIsDetailModalOpen(false)} screen={screen} />

        <div className="relative inline-block text-left">
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-1 text-white font-medium hover:underline cursor-pointer"
          >
            <Plus size={16} />
          </button>

        </div>
      </div>

      {/* Portal Modal */}
      <CreateSlotModal screenId={screenId} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default ScreenCard;
