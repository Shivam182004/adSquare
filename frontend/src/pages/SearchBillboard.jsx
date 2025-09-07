import React, { useEffect, useState, useCallback } from "react";
import { searchBillboards, getBillboards } from "../services/billBoardService";
import BillboardCard from "../components/BillboardCard";
import { useSelector } from "react-redux";
import { selectAuthToken } from "../store/slices/userSlice";
import { getLowestSlotPrice } from "../utils/helper";

export const SearchBillboard = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [billboards, setBillboards] = useState([]);
  const [allBillboards, setAllBillboards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const token = useSelector(selectAuthToken);

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const data = await getBillboards(token);
        const billboardArray = data?.response?.data;
        setAllBillboards(billboardArray);
        setBillboards(billboardArray);
      } catch (error) {
        console.error("Failed to load billboards:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  // Debounced search query handler
  const handleSearch = useCallback(async (query) => {
    setLoading(true);
    try {
      const results = await searchBillboards(query, token);
      setBillboards(results);
      setSearched(true);
    } catch (error) {
      console.error("Search failed:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      if (searchQuery.trim()) {
        handleSearch(searchQuery.trim());
      } else {
        setBillboards(allBillboards);
      }
    }, 500);

    return () => clearTimeout(debounceTimer);
  }, [searchQuery, allBillboards, handleSearch]);

  const renderBillboardList = (list) => {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((billboard) => (
          <BillboardCard
            key={billboard.screenId}
            id={billboard.screenId}
            title={billboard.name}
            location={billboard.location_name}
            price={getLowestSlotPrice(billboard.slots)}
            photoId={billboard.photoId}   // ✅ pass photoId directly
            views={billboard.daily_traffic}
            fullWidth={true}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 mb-10">
      {/* Main Content Wrapper */}
      {/* <div className="max-w-6xl mx-auto px-4 pt-16 pb-12"> */}
      <div className="w-full px-2 lg:px-4 pt-16 pb-12">

        {/* Sticky Search Bar */}
        <div className="sticky top-16 z-10 bg-white shadow-md p-4 mb-6 rounded-lg">
          {/* Search Input and Button */}
          <div className="flex items-center gap-4">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by location or billboard name"
              className="flex-grow border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Results Section */}
        {searched && (
          <div>
            <h2 className="text-xl font-semibold mb-4">
              {billboards.length > 0
                ? `Found ${billboards.length} billboards`
                : "No billboards found"}
            </h2>
            {loading ? (
              <p>Loading results...</p>
            ) : (
              renderBillboardList(billboards)
            )}
          </div>
        )}

        {/* If no search yet, show all billboards */}
        {!searched && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Available Billboards</h2>
            {loading ? (
              <p>Loading billboards...</p>
            ) : (
              renderBillboardList(billboards)
            )}
          </div>
        )}
      </div>
    </div>
  );
};
