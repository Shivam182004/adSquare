import React from "react";
import { CalendarDays, Clock, Eye } from 'lucide-react';

export const ActivePromoCard = ({ promo }) => {
    return (
        <div className="bg-white shadow-md rounded-xl p-4 w-full max-w-md">
            <div className="flex items-start justify-between">
                {/* <h2 className="text-lg font-semibold">{promo.title}</h2> */}
                <h2 className="text-lg font-semibold">Summer Sale Promotion</h2>
                <span className="bg-green-100 text-green-600 text-xs font-semibold px-2 py-1 rounded-md">
                    {promo.status}
                </span>
            </div>
            {/* <p className="text-right text-lg font-bold mt-2">${promo.price}</p> */}
            <p className="text-right text-lg font-bold mt-2">$20</p>

            <div className="flex gap-4 items-center mt-4">
                <img
                    src="/vite.svg"
                    alt="promo"
                    className="w-16 h-16 rounded-md object-cover"
                />
                {/* <div className="space-y-1 text-sm text-gray-600">
          <p>📅 {promo.startDate} - {promo.endDate}</p>
          <p>⏱ {promo.slots} slots on {promo.screens} screens</p>
          <p>👁️ {promo.impressions.toLocaleString()} impressions</p>
        </div> */}
                <div className="space-y-1 text-sm text-gray-600">
                    <p className="flex items-center gap-2">
                        <CalendarDays className="w-4 h-4" />
                        Oct 01, 2025 - OCt 05, 2025
                    </p>
                    <p className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        5 slots on 1 screens
                    </p>
                    <p className="flex items-center gap-2">
                        <Eye className="w-4 h-4" />
                        5,000 impressions
                    </p>
                </div>
            </div>
        </div>
    );
}


