import {
    MapPin,
    CalendarDays,
    BadgeInfo,
    Clock,
    IndianRupee,
    CheckCircle,
} from 'lucide-react';

export const BookingInfo = ({
    screenName,
    adType,
    date,
    startTime,
    endTime,
    bookingId,
    amount,
}) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 px-4 py-10 flex justify-center items-start my-10">
            <div className="bg-white rounded-3xl shadow-xl w-full max-w-lg p-8 flex flex-col items-center space-y-8">

                {/* Success Icon and Message */}
                <div className="flex flex-col items-center">
                    <CheckCircle className="w-14 h-14 text-green-500 mb-2" />
                    <h2 className="text-3xl font-semibold text-gray-800 text-center">
                        Booking Confirmed!
                    </h2>
                    <p className="text-sm text-gray-500 text-center mt-1">
                        Your advertisement has been successfully scheduled.
                    </p>
                </div>

                {/* Screen Info */}
                <div className="text-center">
                    <h3 className="text-xl font-bold text-blue-600">{screenName}</h3>
                    <p className="text-sm text-gray-600">{adType}</p>
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full text-sm text-gray-700">
                    <InfoItem icon={<CalendarDays className="w-6 h-6 text-gray-500" />} label="Date" value={date} />
                    <InfoItem icon={<BadgeInfo className="w-6 h-6 text-gray-500" />} label="Ad Type" value={adType} />
                    <InfoItem icon={<Clock className="w-6 h-6 text-gray-500" />} label="Start Time" value={startTime} />
                    <InfoItem icon={<Clock className="w-6 h-6 text-gray-500" />} label="End Time" value={endTime} />
                </div>

                {/* Amount Paid */}
                {amount && (
                    <div className="flex items-center gap-2 bg-green-50 text-green-700 px-5 py-3 rounded-2xl text-sm font-medium shadow-sm border border-green-200">
                        <IndianRupee className="w-4 h-4" />
                        <span>Amount Paid:</span>
                        <span className="font-semibold">₹{amount}</span>
                    </div>
                )}

                {/* Booking ID */}
                <div className="w-full bg-blue-50 rounded-xl p-4 text-blue-800 font-medium text-center border border-blue-200">
                    Booking ID: <span className="font-semibold">{bookingId}</span>
                </div>
            </div>
        </div>
    );
};

// Reusable component for info items
const InfoItem = ({ icon, label, value }) => (
    <div className="flex items-start gap-3 p-3b px-5 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all">
        {icon}
        <div className="flex flex-row justify-between w-full">
            <span className="text-md font-semibold text-gray-500">{label}</span>
            <span className="text-sm font-medium text-gray-800">{value}</span>
        </div>
    </div>
);
