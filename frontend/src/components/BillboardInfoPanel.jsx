import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getBillboards } from "../services/billBoardService";
import { useSelector } from "react-redux";
import { selectAuthToken } from "../store/slices/userSlice";
import {
    getAverageSlotPrice,
    getHighestSlotPrice,
    getLowestSlotPrice,
} from "../utils/helper";

const BillboardInfoPanel = ({ billboard, billboardId }) => {
    const { id: paramId } = useParams();
    const token = useSelector(selectAuthToken);

    const id = billboardId || paramId;
    const [billboardData, setBillboardData] = useState(billboard ?? undefined);

    const API_URL = import.meta.env.VITE_API_URL;

    useEffect(() => {
        if (billboard) return; // already passed from parent (BillboardDetails)
        if (!id || !token) return;

        const fetchBillboard = async () => {
            try {
                const data = await getBillboards(token);
                const list = data?.response?.data || [];
                const found = list.find(
                    (b) =>
                        String(b.screenId) === String(id) || String(b.id) === String(id)
                );
                setBillboardData(found || null);
            } catch (error) {
                console.error("Error fetching billboard info:", error);
                setBillboardData(null);
            }
        };

        fetchBillboard();
    }, [id, token, billboard]);

    if (billboardData === undefined) {
        return (
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
                Loading billboard info...
            </div>
        );
    }

    if (billboardData === null) {
        return (
            <div className="bg-white p-6 rounded-lg shadow-md text-center text-red-500">
                Billboard not found
            </div>
        );
    }

    return (
        <div className="space-y-6 lg:sticky lg:top-20 self-start lg:pr-6 lg:border-r lg:border-gray-200">
            {/* Billboard Image & Title */}
            <div className="bg-white p-4 rounded-lg shadow-md text-center">
                <img
                    src={
                        billboardData.photoId
                            ? `${API_URL}/api/v1/files/${billboardData.photoId}`
                            : "https://placehold.co/600x300?text=Billboard"
                    }
                    alt={billboardData.name}
                    className="w-full h-40 object-cover rounded-lg mb-3"
                    onError={(e) => {
                        e.target.src = "https://placehold.co/600x300?text=Image+Not+Found";
                    }}
                />
                <h2 className="font-semibold text-lg">{billboardData.name}</h2>
                <p className="text-gray-500 text-sm">{billboardData.location_name}</p>
            </div>

            {/* Billboard Info */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <h3 className="font-semibold text-lg mb-3">Billboard Info</h3>
                <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                        <div className="text-gray-500">Size</div>
                        <div className="font-semibold">{billboardData.screen_size}</div>
                    </div>
                    <div>
                        <div className="text-gray-500">Type</div>
                        <div className="font-semibold">{billboardData.screen_type}</div>
                    </div>
                    <div>
                        <div className="text-gray-500">Area</div>
                        <div className="font-semibold">{billboardData.location_name}</div>
                    </div>
                </div>
            </div>

            {/* Pricing Info */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <h3 className="font-semibold text-lg mb-3">Pricing</h3>
                <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                        <div className="text-gray-500">Off-Peak</div>
                        <div className="font-semibold text-blue-600">
                            ₹ {getLowestSlotPrice(billboardData.slots)}
                        </div>
                    </div>
                    <div>
                        <div className="text-gray-500">Standard</div>
                        <div className="font-semibold text-blue-600">
                            ₹ {getAverageSlotPrice(billboardData.slots)}
                        </div>
                    </div>
                    <div>
                        <div className="text-gray-500">Peak</div>
                        <div className="font-semibold text-blue-600">
                            ₹ {getHighestSlotPrice(billboardData.slots)}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BillboardInfoPanel;
