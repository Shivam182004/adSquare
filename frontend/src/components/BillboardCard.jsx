import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Users } from 'lucide-react';

const BillboardCard = ({
  id,
  title,
  location,
  price = 0,
  photoId,   // ✅ keep this
  fullWidth = false,
  detailed = false,
  rating,
  views,
  className
}) => {
  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_API_URL;

  // Build correct image URL (served via fileRoutes in backend)
  const imageUrl = photoId
    ? `${API_URL}/api/v1/files/${photoId}`
    : "https://placehold.co/300x180?text=Billboard";

  const handleClick = () => {
    if (!detailed) navigate(`/billboard/${id}`);
  };

  return (
    <div
      onClick={handleClick}
      role="button"
      aria-label={`View ${title}`}
      tabIndex={0}
      className={`
        ${fullWidth ? 'w-full' : 'w-52'}
        bg-white rounded-xl border border-gray-100
        shadow hover:shadow-md transition-shadow
        ${!detailed ? 'cursor-pointer' : ''}
        overflow-hidden group
      `}
    >
      {/* Image */}
      <div className="relative h-28 bg-gray-100 overflow-hidden rounded-t-xl">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={(e) => {
            e.target.src = "https://placehold.co/300x180?text=Image+Not+Found";
          }}
        />
        {detailed && rating && (
          <div className="absolute top-1 right-1 bg-white/90 text-yellow-600 px-1.5 py-0.5 text-[10px] rounded shadow-sm">
            ⭐ {rating}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="px-3 py-2 space-y-0.5">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold text-gray-800 truncate">{title}</h4>
          <div className="text-yellow-600 text-[10px] font-medium bg-yellow-50 px-1.5 py-0.5 rounded">
            ⭐ {rating || 4.5}
          </div>
        </div>

        <p className="text-xs text-gray-600 flex items-center gap-1 truncate">
          <MapPin size={14} className="text-gray-400" />
          {location}
        </p>

        <p className={`text-xs text-gray-600 flex items-center gap-1 ${className}`}>
          <Users size={14} className="text-gray-400" />
          {views || 0} views
        </p>

        {!detailed && (
          <p className="text-sm font-semibold text-blue-600 mt-1">
            ₹ {price || 2000}/hr
          </p>
        )}
      </div>
    </div>
  );
};

export default React.memo(BillboardCard);
