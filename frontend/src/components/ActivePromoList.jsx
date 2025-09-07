import React, { useEffect, useState } from "react";
import axios from "axios";
import { ActivePromoCard } from "./ActivePromoCard";
import { CalendarDays, Clock, Eye } from 'lucide-react';

export const ActivePromoList = () => {
    const [promos, setPromos] = useState([]);

    useEffect(() => {
        const fetchPromos = async () => {
            try {
                const response = await axios.get("");
                setPromos(response.data);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };

        fetchPromos();
    }, []);


    return (
        <div className="w-full ">
            {/* <div className="p-6 grid gap-6 md:grid-cols-2">
      {promos.map(promo => (
        <ActivePromoCard key={promo.id} promo={promo} />
      ))}
    </div> */}
            <div className="bg-white shadow-md rounded-xl p-4 w-full px-10">
                <div className="flex flex-row items-center justify-between">
                    <div className="flex flex-row justify-center items-center gap-5 ">
                        {/* <h2 className="text-lg font-semibold">{promo.title}</h2> */}
                        <h2 className="text-lg font-semibold">Summer Sale Promotion</h2>
                        {/* <span className="bg-green-100 text-green-600 text-xs font-semibold px-2 py-1 rounded-md">
                         {promo.status}
                         </span> */}
                        <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded-3xl">
                            Active
                        </span>
                    </div>
                    {/* <p className="text-right text-lg font-bold mt-2">${promo.price}</p> */}
                    <p className="text-right text-lg font-bold ">$20</p>
                </div>

                <div className="flex gap-8 items-center mt-4">
                    <img
                        src="/vite.svg"
                        alt="promo"
                        className="w-28 h-28 rounded-md object-cover "
                    />
                    {/* <div className="space-y-1 text-sm text-gray-600">
          <p>📅 {promo.startDate} - {promo.endDate}</p>
          <p>⏱ {promo.slots} slots on {promo.screens} screens</p>
          <p>👁️ {promo.impressions.toLocaleString()} impressions</p>
        </div> */}
                    <div className="space-y-1 text-md text-gray-500 font-semibold">
                        <p className="flex items-center gap-2">
                            <CalendarDays className="w-5 h-5" />
                            Oct 05, 2025 - Oct 10, 2025
                        </p>
                        <p className="flex items-center gap-2">
                            <Clock className="w-5 h-5" />
                            5 slots on 1 screens
                        </p>
                        <p className="flex items-center gap-2">
                            <Eye className="w-5 h-5" />
                            5000 impressions
                        </p>
                    </div>
                </div>
            </div>
        </div>


    );
};


