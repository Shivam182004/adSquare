import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getBillboards } from "../services/billBoardService";
import BillboardCard from "../components/BillboardCard";
import {
  getActiveCampaigns,
  searchActiveCampaigns,
} from "../services/campaginService";
import { useSelector, useDispatch } from "react-redux";
import { selectAuthToken } from "../store/slices/userSlice";
import {
  getAverageSlotPrice,
  getHighestSlotPrice,
  getLowestSlotPrice,
} from "../utils/helper";
import { setScreenDetails } from "../store/slices/bookSlice";
import BillboardInfoPanel from "../components/BillboardInfoPanel";
const BillboardDetails = () => {
  const { id } = useParams();
  const [billboard, setBillboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [campaigns, setCampaigns] = useState([]);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [hasFutureSlots, setHasFutureSlots] = useState(false);
  const token = useSelector(selectAuthToken);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBillboardDetails = async () => {
      try {
        const data = await getBillboards(token);
        const found = data.response.data.find((b) => b.screenId === id);
        setBillboard(found);

        console.log("Screen Data:", found);
        // console.log("Slot form found:", found.slots);

        if (found?.slots) {
          console.log("Slots Data:", found.slots);
        } else {
          console.log("No slots found for this screen.");
        }

        if (!found?.slots?.length) {
          setHasFutureSlots(false);
          return;
        }

        const availableDates = [...new Set(found.slots.map((s) => s.date))];
        if (availableDates.length === 0) {
          setHasFutureSlots(false);
        } else {
          const firstDate = availableDates[0];
          setSelectedDate(firstDate);
          const firstAvailableSlot = getFilteredSlots(
            found.slots,
            firstDate
          )[0];
          if (firstAvailableSlot) setSelectedSlot(firstAvailableSlot);
          setHasFutureSlots(true);
        }

        const allCampaigns = await getActiveCampaigns();
        setCampaigns(allCampaigns);
      } catch (error) {
        console.error("Error fetching details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBillboardDetails();
  }, [id, token]);

  const getFilteredSlots = (slots, date) => {
    const now = new Date();
    return slots
      .filter((slot) => {
        if (slot.date !== date) return false;
        const slotDateTime = new Date(`${slot.date}T${slot.startTime}`);
        if (slot.date === now.toISOString().split("T")[0]) {
          return slotDateTime >= now;
        }
        return true;
      })
      .sort((a, b) => {
        const aTime = new Date(`${a.date}T${a.startTime}`);
        const bTime = new Date(`${b.date}T${b.startTime}`);
        return aTime - bTime;
      });
  };

  if (loading) return <div className="text-center mt-20">Loading...</div>;
  if (!billboard)
    return <div className="text-center mt-10">Billboard not found</div>;
  const handleDateSelect = (date) => {
    setSelectedDate(date);
    const firstSlot = getFilteredSlots(billboard.slots, date)[0];
    setSelectedSlot(firstSlot || null);
  };
  const handleUpload = () => {
    if (!selectedSlot) return;

    dispatch(
      setScreenDetails({
        screenId: billboard.screenId,
        slotId: selectedSlot.slotId,
        date: selectedSlot.date,
        startTime: selectedSlot.startTime,
        endTime: selectedSlot.endTime,
        screenName: billboard.name,
        location: billboard.location,
        price: selectedSlot.price,
      })
    );

    // ✅ Send billboardId to BookingPage
    navigate("/book-slot", { state: { billboardId: billboard.screenId } });
  };
  const dateOptions = [...new Set(billboard.slots.map((slot) => slot.date))];
  const filteredTimeSlots = getFilteredSlots(billboard.slots, selectedDate);
  const isPastSlot = (slot) => {
    const now = new Date();
    const todayStr = now.toISOString().split("T")[0]; // YYYY-MM-DD
    if (slot.date < todayStr) {
      return true;
    }
    if (slot.date === todayStr) {
      const [hours, minutes] = slot.startTime.split(":").map(Number);
      const slotDateTime = new Date(slot.date);
      slotDateTime.setHours(hours, minutes, 0, 0);
      return slotDateTime < now;
    }
    return false;
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 px-4 py-6 sm:px-6 lg:px-8 mt-10 mb-16">
      <div className="max-w-8xl mx-auto">
        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[30%_70%] gap-6">
          <BillboardInfoPanel billboard={billboard} />

          {/* RIGHT COLUMN */}
          <div className="space-y-6">
            {/* Date Selector */}
            {hasFutureSlots && filteredTimeSlots.length > 0 ? (
              <h2 className="font-semibold text-lg">Select Date & Time</h2>
            ) : (
              <p>No Slots available at the moment</p>
            )}

            {/* Date Buttons */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
              {dateOptions
                .sort((a, b) => new Date(a) - new Date(b))
                .filter(
                  (date) =>
                    new Date(date).setHours(0, 0, 0, 0) >=
                    new Date().setHours(0, 0, 0, 0)
                )
                .map((date, index) => (
                  <button
                    key={index}
                    onClick={() => handleDateSelect(date)}
                    className={`px-4 py-2 rounded-full text-sm whitespace-nowrap flex-shrink-0 ${selectedDate === date
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-700"
                      }`}
                  >
                    {new Date(date).toDateString()}
                  </button>
                ))}
            </div>

            {/* All Slots */}
        
            <div className="space-y-6 mt-6">
              <h2 className="font-semibold text-lg">All Slots</h2>

              {selectedDate ? (
                <div>
                  <div className="font-semibold text-blue-700 mb-2">
                    {new Date(selectedDate).toDateString()}
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {billboard.slots
                      .filter((slot) => slot.date === selectedDate) // ✅ Only current selected date
                      .map((slot) => {
                        const isBooked = slot.isBooked;
                        const isPast = isPastSlot(slot);
                        const isSelected = selectedSlot?.slotId === slot.slotId;

                        const handleSlotClick = () => {
                          if (!isBooked && !isPast) {
                            setSelectedSlot(slot);
                          }
                        };

                        return (
                          <button
                            key={slot.slotId}
                            onClick={handleSlotClick}
                            disabled={isBooked || isPast}
                            className={`p-4 rounded-xl border w-full transition-all duration-200 ease-in-out
                  ${isBooked
                                ? "bg-red-50 border-red-200 text-red-700 opacity-70 cursor-not-allowed"
                                : isPast
                                  ? "bg-gray-300 border-gray-400 text-gray-600 opacity-70 cursor-not-allowed"
                                  : isSelected
                                    ? "bg-blue-600 border-blue-600 text-white ring-2 ring-blue-300"
                                    : "bg-green-50 border-green-200 text-green-700 hover:bg-blue-50 hover:shadow-md"
                              }`}
                          >
                            <div className="font-medium text-sm">
                              {slot.startTime} - {slot.endTime}
                            </div>
                            <div className="text-xs">₹ {slot.price}/hr</div>
                            <div className="text-xs mt-1 font-semibold">
                              {isBooked
                                ? "Booked"
                                : isPast
                                  ? "Past"
                                  : isSelected
                                    ? "Selected"
                                    : "Available"}
                            </div>
                          </button>
                        );
                      })}
                  </div>
                </div>
              ) : (
                <p>No Slots available at the moment</p>
              )}
            </div>

            {/* Campaign Selection */}
            {selectedSlot && (
              <div className="space-y-3 mt-6">
                <h2 className="font-semibold text-lg">Select Campaign</h2>
                {campaigns.length === 0 ? (
                  <div className="text-sm text-gray-500">
                    No active campaigns available
                  </div>
                ) : (
                  campaigns.map((campaign) => {
                    const isSelected = selectedCampaign?.id === campaign.id;

                    const handleCampaignSelect = () => {
                      setSelectedCampaign((prev) =>
                        prev?.id === campaign.id ? null : campaign
                      );
                    };

                    return (
                      <div
                        key={campaign.id}
                        onClick={handleCampaignSelect}
                        className={`cursor-pointer border rounded-lg p-4 shadow-sm flex items-center justify-between transition 
                        ${isSelected
                            ? "bg-blue-500 text-white border-blue-500"
                            : "bg-white hover:bg-blue-50"
                          }`}
                      >
                        <div>
                          <div
                            className={`font-semibold ${isSelected ? "text-white" : ""
                              }`}
                          >
                            {campaign.title}
                          </div>
                          <div
                            className={`text-xs ${isSelected ? "text-white/80" : "text-gray-500"
                              }`}
                          >
                            {campaign.dateRange}
                          </div>
                        </div>
                        <span
                          className={`text-xl ${isSelected ? "text-white" : "text-gray-400"
                            }`}
                        >
                          &rarr;
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {/* Book Button */}
            <button
              onClick={handleUpload}
              disabled={!selectedSlot}
              className={`w-full py-3 mt-4 rounded-lg font-semibold shadow-md transition 
              ${!selectedSlot
                  ? "bg-blue-300 text-white opacity-50 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
                }`}
            >
              Upload Ad
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillboardDetails;
