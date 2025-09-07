// import React, { useEffect, useState } from "react";
// import { useSelector } from "react-redux";
// import { Loader2 } from "lucide-react";
// import { selectUserEmail } from "../store/slices/userSlice";
// import { getAllCampaignsbyMail } from "../services/campaginService";
// import BookingCard from "./BookingCard";

// const BookingCardsList = () => {
//   const email = useSelector(selectUserEmail);
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchBookings = async () => {
//       try {
//         const data = await getAllCampaignsbyMail(email);
//         setBookings(Array.isArray(data) ? data : []);
//         setError(null);
//       } catch (err) {
//         console.error("Fetch error:", err);
//         setError(err.message || "Failed to load bookings");
//         setBookings([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (email) {
//       fetchBookings();
//     } else {
//       setLoading(false);
//       setError("No email provided");
//     }
//   }, [email]);

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-40">
//         <Loader2 className="animate-spin text-gray-400 w-8 h-8" />
//         <span className="ml-2">Loading bookings...</span>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-md">
//         Error: {error}
//       </div>
//     );
//   }

//   if (!bookings || bookings.length === 0) {
//     return (
//       <div className="bg-blue-50 border border-blue-200 text-blue-600 p-4 rounded-md">
//         No bookings found for your account.
//       </div>
//     );
//   }

//   return (
//     <div className="relative">
//       <div className="overflow-x-auto pb-4 scrollbar-hide">
//         <div className="flex space-x-4 px-4 py-2">
//           {bookings.map((booking) => (
//             <BookingCard key={booking.bookingId} booking={booking} />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BookingCardsList;

import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Calendar, CheckCircle, AlertCircle, Loader2, Info } from "lucide-react";
import { selectUserEmail } from "../store/slices/userSlice";
import { getAllCampaignsbyMail } from "../services/campaginService";


const BookingCard = ({ booking }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusDetails = (status) => {
    switch (status) {
      case 'CONFIRMED':
        return {
          icon: <CheckCircle className="w-4 h-4" />,
          color: 'bg-green-100 text-green-700',
          text: 'Confirmed'
        };
      case 'PENDING':
        return {
          icon: <Loader2 className="w-4 h-4 animate-spin" />,
          color: 'bg-yellow-100 text-yellow-700',
          text: 'Pending'
        };
      case 'CANCELLED':
        return {
          icon: <AlertCircle className="w-4 h-4" />,
          color: 'bg-red-100 text-red-700',
          text: 'Cancelled'
        };
      default:
        return {
          icon: <Info className="w-4 h-4" />,
          color: 'bg-gray-100 text-gray-700',
          text: status
        };
    }
  };

  const statusDetails = getStatusDetails(booking.status);

  return (
    <div className="flex-shrink-0 w-80 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300 hover:-translate-y-1">
      <div className="p-5 space-y-4">
        <div className="flex justify-between items-start">
          <div className="pr-2">
            <h3 className="font-semibold text-gray-900 line-clamp-1">
              {booking.campaignName || 'Unnamed Campaign'}
            </h3>
            <p className="text-sm text-gray-500 line-clamp-2">
              {booking.adDetails || 'No description available'}
            </p>
          </div>
          <span className={`${statusDetails.color} text-xs px-2.5 py-1 rounded-full flex items-center gap-1`}>
            {statusDetails.icon}
            {statusDetails.text}
          </span>
        </div>

        <div className="space-y-3">
          <div className="flex items-center text-sm text-gray-600 gap-2">
            <Calendar className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <span className="truncate">Booked on {formatDate(booking.createdAt)}</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 p-2 rounded-lg text-sm">
              <p className="text-gray-500 text-xs">Screen ID</p>
              <p className="font-medium truncate">{booking.screenId || 'N/A'}</p>
            </div>
            <div className="bg-gray-50 p-2 rounded-lg text-sm">
              <p className="text-gray-500 text-xs">Slot ID</p>
              <p className="font-medium truncate">{booking.slotId || 'N/A'}</p>
            </div>
          </div>

          <div className="flex justify-between items-center pt-1">
            <div className="text-sm text-gray-500 truncate">
              ID: {booking.bookingId}
            </div>
            <div className="font-bold text-blue-600 whitespace-nowrap">
              ₹{booking.price ? booking.price.toLocaleString('en-IN') : '0'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const BookingCardsList = () => {
  const email = useSelector(selectUserEmail);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const data = await getAllCampaignsbyMail(email);
        setBookings(Array.isArray(data) ? data : []);
        setError(null);
      } catch (err) {
        console.error("Fetch error:", err);
        setError(err.message || "Failed to load bookings");
        setBookings([]);
      } finally {
        setLoading(false);
      }
    };

    if (email) {
      fetchBookings();
    } else {
      setLoading(false);
      setError("No email provided");
    }
  }, [email]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-40">
        <Loader2 className="animate-spin text-gray-400 w-8 h-8" />
        <span className="ml-2">Loading bookings...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-md">
        Error: {error}
      </div>
    );
  }

  if (!bookings || bookings.length === 0) {
    return (
      <div className="bg-blue-50 border border-blue-200 text-blue-600 p-4 rounded-md">
        No bookings found for your account.
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="overflow-x-auto pb-4 scrollbar-hide">
        <div className="flex space-x-4 px-4 py-2">
          {bookings.map((booking) => (
            <BookingCard key={booking.bookingId} booking={booking} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BookingCardsList;