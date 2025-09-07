// import React, { useRef, useEffect } from "react";
// import {
//     Calendar,
//     CheckCircle,
//     AlertCircle,
//     Loader2,
//     Info,
//     Film,
//     Clock,
//     Hash,
//     IndianRupee
// } from "lucide-react";

// const BookingCard = ({ booking, screens, index }) => {
//     const videoRef = useRef(null);

//     const screen = screens.find(s => s.screenId === booking.screenId);
//     const screenName = screen?.name || "N/A";
//     const slot = screen?.slots?.find(sl => sl.slotId === booking.slotId);
//     const slotTime = slot ? `${slot.startTime} - ${slot.endTime}` : "N/A";

//     const formatDate = (dateString) =>
//         new Date(dateString).toLocaleDateString("en-US", {
//             year: "numeric",
//             month: "short",
//             day: "numeric",
//         });

//     const getStatusDetails = (status) => {
//         switch (status) {
//             case "CONFIRMED":
//                 return { icon: <CheckCircle className="w-4 h-4 text-emerald-500" />, color: "text-emerald-700", text: "Confirmed" };
//             case "PENDING":
//                 return { icon: <Loader2 className="w-4 h-4 text-amber-500 animate-spin" />, color: "text-amber-700", text: "Pending Approval" };
//             case "CANCELLED":
//                 return { icon: <AlertCircle className="w-4 h-4 text-rose-500" />, color: "text-rose-700", text: "Cancelled" };
//             default:
//                 return { icon: <Info className="w-4 h-4 text-gray-500" />, color: "text-gray-700", text: status };
//         }
//     };

//     const statusDetails = getStatusDetails(booking.status);

//     // Limit video to first 5 seconds
//     useEffect(() => {
//         const video = videoRef.current;
//         if (video) {
//             const handleTimeUpdate = () => {
//                 if (video.currentTime >= 5) video.currentTime = 0;
//             };
//             video.addEventListener("timeupdate", handleTimeUpdate);
//             return () => video.removeEventListener("timeupdate", handleTimeUpdate);
//         }
//     }, []);

//     return (
//         <div
//             className={`relative flex flex-col h-full rounded-xl border border-gray-300 overflow-hidden transition-all duration-300 group hover:shadow-2xl 
//                 ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
//         >
//             {/* Media */}
//             <div className="relative w-full h-40 sm:h-48 overflow-hidden bg-gray-100">
//                 {booking.adVideoUrl ? (
//                     <video
//                         ref={videoRef}
//                         src={booking.adVideoUrl}
//                         className="w-full h-full object-cover"
//                         autoPlay
//                         muted
//                         loop
//                         playsInline
//                     />
//                 ) : booking.adImageUrl ? (
//                     <img
//                         src={booking.adImageUrl}
//                         alt={booking.campaignName || "Campaign Ad"}
//                         className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
//                     />
//                 ) : (
//                     <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
//                         No media available
//                     </div>
//                 )}
//             </div>

//             {/* Content */}
//             <div className="p-3 flex flex-col flex-1">
//                 {/* Title + Status */}
//                 <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2 gap-1">
//                     <h3 className="font-semibold text-gray-900 text-lg leading-snug truncate">
//                         {booking.campaignName || "Unnamed Campaign"}
//                     </h3>
//                     <span className={`px-2 py-0.5 text-xs sm:text-sm font-medium rounded-full flex items-center gap-1 ${statusDetails.color}`}>
//                         {statusDetails.icon}
//                         {statusDetails.text}
//                     </span>
//                 </div>

//                 {/* Description */}
//                 <p className="text-sm text-gray-600 mb-3 line-clamp-2">
//                     {booking.adDetails || "No description provided"}
//                 </p>

//                 {/* Details Grid - responsive */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 flex-1">
//                     {[
//                         { icon: <Film className="w-4 h-4 text-blue-500" />, label: "Screen", value: screenName },
//                         { icon: <Clock className="w-4 h-4 text-purple-500" />, label: "Time Slot", value: slotTime },
//                         { icon: <Hash className="w-4 h-4 text-green-500" />, label: "Booking ID", value: booking.bookingId },
//                         { icon: <IndianRupee className="w-4 h-4 text-yellow-500" />, label: "Total Amount", value: `₹${booking.price ? booking.price.toLocaleString("en-IN") : "0"}` }
//                     ].map((item, i) => (
//                         <div
//                             key={i}
//                             className="bg-gray-50 px-2 py-1 rounded-lg text-xs sm:text-sm border border-gray-200 flex flex-wrap items-center gap-1"
//                         >
//                             {item.icon}
//                             <span className="text-gray-500 whitespace-nowrap">{item.label}:</span>
//                             <span className="font-semibold text-gray-600 break-all">{item.value}</span>
//                         </div>
//                     ))}
//                 </div>

//                 {/* Footer */}
//                 <div className="mt-3 pt-2 border-t border-gray-100 flex items-center gap-2 text-xs text-gray-500">
//                     <Calendar className="w-3.5 h-3.5 text-gray-400" />
//                     {formatDate(booking.createdAt)}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default BookingCard;



import React, { useRef, useEffect, useState } from "react"; // ✅ added useState
import {
    Calendar,
    Film,
    Clock,
    Hash,
    IndianRupee
} from "lucide-react";
import BookingCardDetails from "./BookingCardDetails";

const BookingCard = ({ booking, screens, index }) => {
    const videoRef = useRef(null);
    const [showDetails, setShowDetails] = useState(false); // ✅ moved here

    const screen = screens.find(s => s.screenId === booking.screenId);
    const screenName = screen?.name || "N/A";
    const slot = screen?.slots?.find(sl => sl.slotId === booking.slotId);
    const slotTime = slot ? `${slot.startTime} - ${slot.endTime}` : "N/A";

    const formatDate = (dateString) =>
        new Date(dateString).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });

    const getStatusColor = (status) => {
        switch (status) {
            case "CONFIRMED": return ["#0B6623", "#064420"];
            case "PENDING": return ["#FBBF24", "#B45309"];
            case "CANCELLED": return ["#F87171", "#B91C1C"];
            default: return ["#9CA3AF", "#4B5563"];
        }
    };

    useEffect(() => {
        const video = videoRef.current;
        if (video) {
            const handleTimeUpdate = () => {
                if (video.currentTime >= 5) video.currentTime = 0;
            };
            video.addEventListener("timeupdate", handleTimeUpdate);
            return () => video.removeEventListener("timeupdate", handleTimeUpdate);
        }
    }, []);

    const [lightColor, darkColor] = getStatusColor(booking.status);

    return (
        <>
            <div
                className={`relative flex flex-col h-full rounded-xl border border-gray-300 overflow-hidden transition-all duration-300 group hover:shadow-lg 
                    ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
            >
                {/* Status Ribbon */}
                <div
                    className="absolute top-6 -left-12 w-48 text-white text-xs font-bold uppercase tracking-wider transform -rotate-45 text-center shadow-lg z-20"
                    style={{
                        background: `linear-gradient(135deg, ${lightColor}, ${darkColor})`,
                        padding: "5px 0",
                        boxShadow: "0 3px 6px rgba(0,0,0,0.4), inset 0 -2px 5px rgba(255,255,255,0.2)"
                    }}
                >
                    <span style={{ textShadow: "1px 1px 2px rgba(0,0,0,0.4)" }}>
                        {booking.status || "Unknown"}
                    </span>
                </div>

                {/* Triangular Fold */}
                <div
                    className="absolute top-0 right-0"
                    style={{
                        borderTop: "12px solid rgba(0,0,0,0.2)",
                        borderLeft: "12px solid transparent",
                        transform: "translate(35px, 13px) rotate(45deg)",
                        zIndex: 10
                    }}
                ></div>

                {/* Media */}
                <div className="relative w-full h-40 sm:h-48 overflow-hidden bg-gray-100">
                    {booking.adVideoUrl ? (
                        <video
                            ref={videoRef}
                            src={`${import.meta.env.VITE_API_URL}/api/v1/files/${booking.adVideoUrl.replace("gridfs:", "")}`}
                            className="w-full h-full object-cover"
                            autoPlay
                            muted
                            loop
                            playsInline
                        />
                    ) : booking.adImageUrl ? (
                        <img
                            src={`${import.meta.env.VITE_API_URL}/api/v1/files/${booking.adImageUrl.replace("gridfs:", "")}`}
                            alt={booking.campaignName || "Campaign Ad"}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                            No media available
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="p-3 flex flex-col flex-1">
                    <h3 className="font-semibold text-gray-900 text-lg leading-snug truncate mb-2">
                        {booking.campaignName || "Unnamed Campaign"}
                    </h3>

                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                        {booking.adDetails || "No description provided"}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 flex-1">
                        {[
                            { icon: <Film className="w-4 h-4 text-blue-500" />, label: "Screen", value: screenName },
                            { icon: <Clock className="w-4 h-4 text-purple-500" />, label: "Time Slot", value: slotTime },
                            { icon: <Hash className="w-4 h-4 text-green-500" />, label: "Booking ID", value: booking.bookingId },
                            { icon: <IndianRupee className="w-4 h-4 text-yellow-500" />, label: "Total Amount", value: `₹${booking.price ? booking.price.toLocaleString("en-IN") : "0"}` }
                        ].map((item, i) => (
                            <div
                                key={i}
                                className="bg-gray-50 px-2 py-1 rounded-lg text-xs sm:text-sm border border-gray-200 flex flex-wrap items-center gap-1"
                            >
                                {item.icon}
                                <span className="text-gray-500 whitespace-nowrap">{item.label}:</span>
                                <span className="font-semibold text-gray-600 break-all">{item.value}</span>
                            </div>
                        ))}
                    </div>

                    {/* Footer */}
                    <div className="mt-2 pt-2 border-t border-gray-100 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Calendar className="w-3.5 h-3.5 text-gray-400" />
                            {formatDate(booking.createdAt)}
                        </div>

                        <button
                            onClick={() => setShowDetails(true)}
                            className="text-s font-medium text-blue-600 hover:text-blue-800 hover:underline mx-4"
                        >
                            View Details
                        </button>
                    </div>
                </div>
            </div>

            {/* Popup */}
            {showDetails && (
                <BookingCardDetails
                    booking={booking}
                    screen={screen}
                    slotTime={slotTime}
                    formatDate={formatDate}
                    onClose={() => setShowDetails(false)}
                />
            )}
        </>
    );
};

export default BookingCard;
