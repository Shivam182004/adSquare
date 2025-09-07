import React from "react";

const UpgradePromo = () => {
  return (
    <div className="bg-blue-600 rounded-xl p-3 text-white mt-4 mb-12">
      <div className="flex justify-between items-center gap-3">
        <div className="space-y-0.5">
          <h3 className="text-sm font-semibold">Upgrade to Pro</h3>
          <p className="text-xs opacity-80">
            Save 20% on bookings & unlock analytics
          </p>
        </div>
        <button className="bg-white text-blue-600 px-2.5 py-1 text-xs rounded-full font-medium hover:bg-blue-50 transition">
          Upgrade
        </button>
      </div>
    </div>
  );
}

export default UpgradePromo;
