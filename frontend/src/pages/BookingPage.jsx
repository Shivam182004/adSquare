import React from "react";
import BillboardInfoPanel from "../components/BillboardInfoPanel";
import BookingForm from "../components/BookingForm";
import { useLocation } from "react-router-dom";

const BookingPage = () => {
    const location = useLocation();
    const billboardId = location.state?.billboardId;

    if (!billboardId) {
        return (
            <div className="text-center mt-20 text-red-500">
                No billboard selected. Please go back and choose one.
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white text-gray-800 px-4 py-6 sm:px-6 lg:px-8 mt-10 mb-16">
            <div className="max-w-8xl mx-auto grid grid-cols-1 lg:grid-cols-[30%_70%] gap-6">

                {/* LEFT COLUMN — hidden on mobile */}
                <div className="hidden lg:block">
                    <BillboardInfoPanel billboardId={billboardId} />
                </div>

                {/* RIGHT COLUMN — Booking form */}
                <div className="space-y-6 bg-white rounded-xl shadow-md p-6">
                    <BookingForm />
                </div>
            </div>
        </div>
    );
};

export default BookingPage;
