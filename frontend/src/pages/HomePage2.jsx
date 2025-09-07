import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BillboardCard from "../components/BillboardCard";
import BookingCardsList from "../components/BookingCardsList";
import UpgradePromo from "../components/UpgradePromo";
import { Search, PlusCircle, User } from "lucide-react";
import { getBillboards } from "../services/billBoardService";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  selectAuthToken,
  selectProfileData,
  fetchUserProfile,
} from "../store/slices/userSlice";
import { getLowestSlotPrice } from "../utils/helper";
import AllCampaigns from "../components/AllCampaign";
import { useQuery } from "@tanstack/react-query";
import { selectUserEmail } from "../store/slices/userSlice";

const HomePage2 = () => {
  // const [billboards, setBillboards] = useState([]);
  // const [loading, setLoading] = useState(true);
  const token = useSelector(selectAuthToken);
  const profileData = useSelector(selectProfileData);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const email = useSelector(selectUserEmail);


  useEffect(() => {
    dispatch(fetchUserProfile());
  }, [dispatch]);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['billboards', token],  // token-sensitive cache
    queryFn: async () => {
      const data = await getBillboards(token);
      const billboardArray = data?.response?.data || [];
      return billboardArray.sort((a, b) => a.name.localeCompare(b.name));
    },
    staleTime: 1000 * 60 * 5, // optional (5 mins)
    enabled: !!token, // only run if token exists
  });

  if (isLoading) return <p>Loading billboards...</p>;
  if (isError) return <p>Failed to load billboards</p>;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-grow p-4 mt-16">
        <div className="w-full px-2 lg:px-4">
          {/* Welcome Section */}
          <section className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-1">
              Welcome back, {profileData?.name || "User"}!
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Book digital billboards across Indore
            </p>

            {/* Elegant Action Buttons */}
            <div className="flex items-center justify-center space-x-4 mb-8">
              <button
                className="group flex flex-col items-center justify-center p-2 transition-all duration-200 hover:bg-indigo-50 rounded-xl"
                onClick={() => navigate("/search")}
              >
                <div className="p-3 bg-indigo-100 rounded-full group-hover:bg-indigo-200 transition-colors duration-200 mb-2">
                  <Search className="h-5 w-5 text-indigo-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">
                  Find Billboards
                </span>
                <div className="w-0 h-0.5 bg-indigo-600 mt-1 group-hover:w-full transition-all duration-300"></div>
              </button>

              {/* <button
                className="group flex flex-col items-center justify-center p-2 transition-all duration-200 hover:bg-indigo-50 rounded-xl"
                onClick={() => navigate("/create")}
              >
                <div className="p-3 bg-indigo-100 rounded-full group-hover:bg-indigo-200 transition-colors duration-200 mb-2">
                  <PlusCircle className="h-5 w-5 text-indigo-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">
                  Create Campaign
                </span>
                <div className="w-0 h-0.5 bg-indigo-600 mt-1 group-hover:w-full transition-all duration-300"></div>
              </button> */}

              <button
                className="group flex flex-col items-center justify-center p-2 transition-all duration-200 hover:bg-indigo-50 rounded-xl"
                onClick={() => navigate("/campaign")}
              >
                <div className="p-3 bg-indigo-100 rounded-full group-hover:bg-indigo-200 transition-colors duration-200 mb-2">
                  <User className="h-5 w-5 text-indigo-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">
                  My Campaigns
                </span>
                <div className="w-0 h-0.5 bg-indigo-600 mt-1 group-hover:w-full transition-all duration-300"></div>
              </button>
            </div>
          </section>

          <section className="mb-8">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-base font-semibold text-gray-800">
                Active Campaigns
              </h3>
              <button
                className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                onClick={() => navigate("/campaign")}
              >
                See All
              </button>
            </div>
            {/* Active Campaign Section */}
            <BookingCardsList email={email} />

          </section>

          {/* Featured Billboards Section */}
          <section className="mb-8">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-base font-semibold text-gray-800">
                Featured Billboards
              </h3>
              <button
                className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                onClick={() => navigate("/search")}
              >
                See All
              </button>
            </div>

            {isLoading ? (
              <div className="flex justify-center items-center h-40">
                <p>Loading featured billboards...</p>
              </div>
            ) : (
              <div className="flex gap-4 overflow-x-auto pb-10 scrollbar-hide ">
                {data?.map((billboard) => (
                  <div
                    key={billboard.screenId}
                    className="min-w-[320px] max-w-[360px]"
                  >
                    <BillboardCard
                      key={billboard.screenId}
                      id={billboard.screenId}
                      title={billboard.name}
                      location={billboard.location_name}
                      price={getLowestSlotPrice(billboard.slots)}
                      photoId={billboard.photoId}   // ✅ fixed
                      views={billboard.daily_traffic}
                      fullWidth={true}
                    />
                  </div>
                ))}
              </div>
            )}
          </section>
          {/* <UpgradePromo /> */}
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomePage2;
