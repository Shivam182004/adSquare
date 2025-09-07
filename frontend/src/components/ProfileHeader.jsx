import React from 'react';

export const ProfileHeader = ({ name, email, businessName, avatar }) => {
  return (
    <div className="flex items-center space-x-4 mb-6">
      {avatar ? (
        <img
          src={avatar}
          alt="User Avatar"
          className="w-16 h-16 rounded-full object-cover"
        />
      ) : (
        <div className="w-16 h-16 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-xl">
          {name?.charAt(0) || 'U'}
        </div>
      )}
      <div>
        <h2 className="text-xl font-semibold">{name || 'User'}</h2>
        <p className="text-gray-600">{email || 'user@example.com'}</p>
        {businessName && (
          <p className="text-gray-500 text-sm">{businessName}</p>
        )}
      </div>
    </div>
  );
};