import { XCircle } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { selectScreenDetails } from "../store/slices/bookSlice";

export const FailedBooking = () => {
  const navigate = useNavigate();
  const screenDetails = useSelector(selectScreenDetails);
  const params = useParams();
  const id = screenDetails?.screenId || params.id || "";

  useEffect(() => {
    if (!id) {
      navigate("/", { replace: true });
    }
  }, [id, navigate]);

  const handleRetry = () => {
    if (id) {
      navigate(`/billboard/${id}`);
    } else {
      navigate("/", { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex flex-col justify-center items-center px-4">
      <div className="bg-white rounded-3xl shadow-xl p-8 max-w-md w-full flex flex-col items-center">
        <XCircle className="w-16 h-16 text-red-500 mb-4" />
        <h2 className="text-2xl font-semibold text-red-600 mb-2 text-center">
          Booking Failed
        </h2>
        <p className="text-gray-600 text-center mb-6">
          Something went wrong while processing your booking. Please try again.
        </p>
        <button
          onClick={handleRetry}
          className="px-6 py-3 bg-red-600 text-white text-sm rounded-full shadow hover:bg-red-700 transition"
        >
          Try Again
        </button>
      </div>
    </div>
  );
};

