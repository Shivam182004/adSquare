// Campaign.jsx
import React, { useEffect, useState } from "react";
import BookingCard from "../components/BookingCard";
import { getAllCampaignsbyMail } from "../services/campaginService";
import { getAllScreens } from "../services/screen/screenService";
import { useSelector } from "react-redux";
import { selectUserEmail } from "../store/slices/userSlice";
import {
    Loader2,
    XCircle,
    Filter,
    Calendar as CalendarIcon,
    Search,
} from "lucide-react";

const tabs = [
    { value: "ALL", label: "All Bookings" },
    { value: "CONFIRMED", label: "Confirmed" },
    { value: "PENDING", label: "Pending" },
    { value: "CANCELLED", label: "Cancelled" },
];

const Campaign = () => {
    const email = useSelector(selectUserEmail);
    const [bookings, setBookings] = useState([]);
    const [screens, setScreens] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("ALL");
    const [selectedDate, setSelectedDate] = useState("");
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        if (!email) return;
        const fetchData = async () => {
            try {
                setLoading(true);
                const [campaignData, screenData] = await Promise.all([
                    getAllCampaignsbyMail(email),
                    getAllScreens(),
                ]);
                setBookings(campaignData || []);
                setScreens(screenData || []);
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [email]);

    const filteredBookings = (() => {
        let filtered = bookings;

        // Filter by tab
        if (activeTab !== "ALL") {
            filtered = filtered.filter((b) => b.status === activeTab);
        }

        // Filter by date
        if (selectedDate) {
            filtered = filtered.filter((b) => {
                const bookingDate = new Date(b.createdAt).toISOString().split("T")[0];
                return bookingDate === selectedDate;
            });
        }

        // Filter by search query
        if (searchQuery.trim()) {
            filtered = filtered.filter((b) => {
                const campaignName =
                    b.campaignTitle || b.title || b.name || b.campaignName || "";
                return campaignName
                    .toString()
                    .toLowerCase()
                    .includes(searchQuery.toLowerCase());
            });
        }

        return [...filtered].sort(
            (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
    })();

    const clearDate = () => setSelectedDate("");
    const clearSearch = () => setSearchQuery("");

    return (
        <div className="min-h-screen bg-gray-50 px-4 mt-14 sm:px-6 py-8">
            <div className="max-w-8xl mx-auto">
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                    <div>
                        <h1 className="text-2xl font-semibold text-gray-900">
                            My Campaign Bookings
                        </h1>
                        <p className="text-sm text-gray-500 mt-1">
                            {filteredBookings.length}{" "}
                            {filteredBookings.length === 1 ? "booking" : "bookings"} found
                        </p>
                    </div>
                </div>

                {/* Search + Tabs + Date (Responsive) */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8 w-full">
                    <div className="flex flex-col sm:flex-row lg:items-center gap-3 w-full lg:w-auto">
                        {/* Search bar */}
                        <div className="relative w-full sm:w-64 lg:w-72">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-4 w-4 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                placeholder="Search bookings..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="block w-full pl-10 pr-8 py-2 border border-gray-300 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-gray-400 sm:text-sm"
                            />
                            {searchQuery && (
                                <button
                                    onClick={clearSearch}
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                    title="Clear search"
                                >
                                    <XCircle className="h-4 w-4 text-gray-400 hover:text-gray-600" />
                                </button>
                            )}
                        </div>

                        {/* Tabs */}
                        <div className="flex overflow-x-auto no-scrollbar gap-2 sm:overflow-visible">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.value}
                                    onClick={() => setActiveTab(tab.value)}
                                    className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === tab.value
                                            ? "bg-white border border-gray-200 shadow-sm text-blue-600"
                                            : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                                        }`}
                                >
                                    {activeTab === tab.value && (
                                        <span
                                            className={`w-2 h-2 rounded-full ${tab.value === "CONFIRMED"
                                                    ? "bg-emerald-500"
                                                    : tab.value === "PENDING"
                                                        ? "bg-amber-500"
                                                        : tab.value === "CANCELLED"
                                                            ? "bg-rose-500"
                                                            : "bg-blue-500"
                                                }`}
                                        ></span>
                                    )}
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/*  Date */}
                    <div className="relative sm:w-48 w-full lg:w-48">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <CalendarIcon className="h-4 w-4 text-gray-400" />
                        </div>
                        <input
                            type="date"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        />
                        {selectedDate && (
                            <button
                                onClick={clearDate}
                                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                title="Clear date filter"
                            >
                                <XCircle className="h-4 w-4 text-gray-400 hover:text-gray-600" />
                            </button>
                        )}
                    </div>
                </div>

                {/* Content */}
                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="flex flex-col items-center gap-8 text-gray-500">
                            <Loader2 className="animate-spin h-8 w-8" />
                            <p>Loading your bookings...</p>
                        </div>
                    </div>
                ) : filteredBookings.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4">
                        {filteredBookings.map((booking) => (
                            <BookingCard
                                key={booking.bookingId}
                                booking={booking}
                                screens={screens}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
                        <Filter className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-3 text-lg font-medium text-gray-900">
                            No bookings found
                        </h3>
                        <p className="mt-2 text-sm text-gray-500">
                            {selectedDate || searchQuery
                                ? `Try adjusting your filters to find what you're looking for.`
                                : `You don't have any ${activeTab.toLowerCase()} bookings yet.`}
                        </p>
                        {(selectedDate || searchQuery) && (
                            <button
                                onClick={() => {
                                    clearDate();
                                    clearSearch();
                                }}
                                className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            >
                                Clear filters
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Campaign;
