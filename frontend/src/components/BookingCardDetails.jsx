import React from "react";
import {
    X,
    Monitor,
    CreditCard,
    Calendar as CalendarIcon
} from "lucide-react";
const BookingCardDetails = ({ booking, screen, slotTime, formatDate, onClose }) => {
    const Row = ({ label, value }) => (
        <div className="flex justify-between py-1.5 px-3 hover:bg-gray-50 rounded-lg transition-colors">
            <span className="text-gray-500 text-sm">{label}</span>
            <span className="text-gray-900 font-medium text-sm text-right break-all max-w-[60%]">
                {value || <span className="text-gray-400 italic">Not available</span>}
            </span>
        </div>
    );

    const Section = ({ icon, title, children }) => (
        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
                <div className="p-2 bg-blue-50 rounded-full">
                    {React.cloneElement(icon, { className: "w-4 h-4 text-blue-600" })}
                </div>
                <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wide">
                    {title}
                </h3>
            </div>
            <div className="space-y-1">{children}</div>
        </div>
    );
    const statusColor = {
        completed: "bg-green-100 text-green-800 border border-green-200",
        pending: "bg-yellow-100 text-yellow-800 border border-yellow-200",
        cancelled: "bg-red-100 text-red-800 border border-red-200",
        confirmed: "bg-blue-100 text-blue-800 border border-blue-200"
    }[booking.status?.toLowerCase()] || "bg-gray-100 text-gray-700 border border-gray-200";
    return (
        <div className="fixed inset-0 flex items-center justify-center z-50 backdrop-blur-s bg-black/20 animate-fadeIn">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto relative border border-gray-100 animate-slideUp">

                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-gray-100 px-5 py-2 flex justify-between items-start rounded-t-2xl z-10">
                    <div>
                        <h2 className="text-lg font-bold text-gray-900">Booking Details</h2>
                        <p className="text-sm text-gray-500">{booking.email}</p>
                        <div className="flex items-center gap-2 mt-2 flex-wrap">
                            <span className={`px-3 py-0.5 rounded-full text-xs font-medium ${statusColor}`}>
                                {booking.status || "Unknown"}
                            </span>
                            <span className="text-sm text-gray-500">
                                {formatDate(booking.createdAt)}
                            </span>
                        </div>
                    </div>
                    <button
                        className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                        onClick={onClose}   >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Media Card */}
                <div className="m-4 rounded-xl overflow-hidden shadow-sm border border-gray-200 bg-gray-100 h-44">
                    {booking.adVideoUrl ? (
                        <video
                            src={`${import.meta.env.VITE_API_URL}/api/v1/files/${booking.adVideoUrl.replace("gridfs:", "")}`}
                            className="w-full h-full object-cover"
                            controls
                            autoPlay
                            muted
                            loop
                        />
                    ) : booking.adImageUrl ? (
                        <img
                            src={`${import.meta.env.VITE_API_URL}/api/v1/files/${booking.adImageUrl.replace("gridfs:", "")}`}
                            alt={booking.campaignName || "Campaign Ad"}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                            No media available
                        </div>
                    )}

                </div>
                {/* <div className="p-4 space-y-2 bg-gray-50 ">
                    <h1 className="font-bold text-gray-1000 text-lg leading-snug truncate ">
                        {booking.campaignName || "Unnamed Campaign"}
                    </h1>

                    <p className="text-m text-gray-800 mb-3 line-clamp-2">
                        {booking.adDetails || "No description provided"}
                    </p>
                </div> */}

                {/* Content */}
                <div className="p-4 space-y-2 bg-gray-50">
                    <Section icon={<CalendarIcon />} title="Booking Information">
                        <Row label="Campaign" value={booking.campaignName} />
                        <Row label="Description" value={booking.adDetails} />
                        <Row label="Booking ID" value={booking.bookingId} />
                        <Row label="Time Slot" value={slotTime} />
                        <Row label="Price" value={booking.price ? `₹${booking.price.toLocaleString("en-IN")}` : "N/A"} />
                    </Section>

                    <Section icon={<Monitor />} title="Screen Information">
                        <Row label="Name" value={screen?.name} />
                        <Row label="Location" value={screen?.location_name} />
                        <Row label="Size" value={screen?.screen_size} />
                        <Row label="Type" value={screen?.screen_type} />
                        <Row label="Availability" value={screen?.is_available ? "Available" : "Unavailable"} />
                    </Section>

                    <Section icon={<CreditCard />} title="Payment Information">
                        <Row label="Order ID" value={booking.razorpayOrderId} />
                        <Row label="Payment ID" value={booking.razorpayPaymentId} />
                        <Row label="Payment Method" value={booking.paymentMethod || "Online"} />
                        <Row label="Payment Status"
                            value={
                                booking.status?.toLowerCase() === "pending"
                                    ? "Pending"
                                    : booking.paymentStatus || "Completed"} />
                    </Section>

                </div>

                {/* close button */}
                <div className="sticky bottom-0 bg-white border-t border-gray-100 px-5 py-3 flex justify-end rounded-b-2xl">
                    <button
                        onClick={onClose}
                        className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium shadow-sm transition-colors"     >
                        Close
                    </button>
                </div>
            </div>
        </div >
    );
};
export default BookingCardDetails;
