import React, { useEffect } from "react";
import { ProfileHeader } from "../components/ProfileHeader";
import {
  CreditCard,
  Bell,
  Gift,
  HelpCircle,
  Settings,
  Star,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  selectIsAuthenticated,
  logout,
  selectProfileData,
  selectProfileStatus,
  fetchUserProfile,
  selectAuthToken,
} from "../store/slices/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast, Slide } from "react-toastify";
import LoadingSpinner from "../components/LoadingSpinner";
import { SuccessToast } from "../components/SuccessToast";

const plans = [
  {
    id: 1,
    name: "Starter",
    price: "₹4,999",
    features: ["1 Campaign", "Basic Support", "1 Campaign", "Basic Support"],
  },
  {
    id: 2,
    name: "Growth",
    price: "₹9,999",
    features: [
      "5 Campaigns",
      "Priority Support",
      "5 Campaigns",
      "Priority Support",
      "Analytics",
    ],
  },
  {
    id: 3,
    name: "Pro",
    price: "₹19,999",
    features: [
      "Unlimited Campaigns",
      "Dedicated Manager",
      "Advanced Analytics",
      "Unlimited Campaigns",
      "Dedicated Manager",
      "Advanced Analytics",
    ],
  },
];

const settings = [
  {
    icon: CreditCard,
    title: "Payment Methods",
    description: "Manage your payment options",
    onClick: () => alert("Payment Methods coming soon!"),
  },
  {
    icon: Bell,
    title: "Notifications",
    description: "Manage notification preferences",
    onClick: () => alert("Notifications coming soon!"),
  },
  {
    icon: Gift,
    title: "Refer & Earn",
    description: "Invite friends and earn credits",
    onClick: () => alert("Refer & Earn coming soon!"),
  },
  {
    icon: HelpCircle,
    title: "Help & Support",
    description: "Get assistance and FAQs",
    onClick: () => alert("Help & Support coming soon!"),
  },
  {
    icon: Settings,
    title: "Account Settings",
    description: "Manage your account details",
    onClick: () => alert("Account Settings coming soon!"),
  },
];

export default function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const profileData = useSelector(selectProfileData);
  const profileStatus = useSelector(selectProfileStatus);
  const token = useSelector(selectAuthToken);

  useEffect(() => {
    if (isAuthenticated && token) {
      dispatch(fetchUserProfile());
    }
  }, [dispatch, isAuthenticated, token]);

  const handleLogout = () => {
    dispatch(logout());
    toast(<SuccessToast message={"Logout successful!"} />, {
      position: "top-center",
      autoClose: 3000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      transition: Slide,
    });
    navigate("/", { replace: true });
  };

  if (!isAuthenticated) {
    return (
      <div className="text-center mt-10">
        You must be logged in to view your profile.
      </div>
    );
  }

  if (profileStatus === "loading") {
    return <LoadingSpinner />;
  }

  if (profileStatus === "failed") {
    return (
      <div className="text-center mt-20 text-red-500">
        Error loading profile
      </div>
    );
  }

  if (!profileData) {
    return <div className="text-center mt-20">No profile data available</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 bg-gray-50 w-full overflow-x-hidden mt-10 mb-16">
      <ProfileHeader
        name={profileData?.name || "User"}
        email={profileData?.email || "user@example.com"}
        businessName={profileData?.businessName}
      />

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-0 mb-8 py-2 shadow-md rounded-xl bg-white divide-x-2 divide-gray-100">
        <div className="p-3 md:p-4 text-center min-w-0">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-1 truncate">
            {profileData.credits || 0}
          </h3>
          <p className="text-gray-500 text-xs sm:text-sm">Credits</p>
        </div>

        <div className="p-3 md:p-4 text-center min-w-0">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-1 truncate">
            {profileData.campaigns || 0}
          </h3>
          <p className="text-gray-500 text-xs sm:text-sm truncate">Campaigns</p>
        </div>

        <div className="bg-white rounded-lg p-3 md:p-4 text-center hover:shadow-md transition-shadow min-w-0">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-1 truncate">
            {profileData.bookings || 0}
          </h3>
          <p className="text-gray-500 text-xs sm:text-sm truncate">Bookings</p>
        </div>
      </div>

      {/* Subscription Plans */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Subscription Plans
        </h3>
        <div className="relative">
          <div
            className="flex space-x-4 overflow-x-auto pb-2 
              [scrollbar-width:none] 
              [-ms-overflow-style:none] 
              [&::-webkit-scrollbar]:hidden
              snap-x snap-mandatory"
          >
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`flex-shrink-0 w-64 snap-start rounded-lg p-5 border-2 ${plan.name === "Starter"
                    ? "border-blue-300 bg-blue-50"
                    : "border-gray-200 bg-white"
                  } shadow-sm hover:shadow-md transition-shadow`}
              >
                <h4 className="text-md font-semibold text-gray-800 mb-2">
                  {plan.name}
                </h4>
                <p className="text-blue-600 font-semibold text-lg mb-3">
                  {plan.price}
                  <span className="text-gray-500 text-sm font-normal">
                    /month
                  </span>
                </p>

                <ul className="text-sm text-gray-600 mb-4 space-y-2">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Star size={10} className="fill-blue-500 text-blue-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-2 rounded-md text-sm font-medium transition-colors ${plan.name === "Starter"
                      ? "border border-blue-400 text-blue-600 bg-white hover:bg-blue-50"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                    }`}
                >
                  {plan.name === "Starter" ? "Current Plan" : "Upgrade"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Account Settings */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Account Settings
        </h3>
        <ul className="divide-y divide-gray-100">
          {settings.map(({ icon: Icon, title, description, onClick }, idx) => (
            <li
              key={idx}
              className="flex items-start gap-4 py-3 hover:bg-gray-50 px-2 rounded transition-colors cursor-pointer"
              onClick={onClick}
            >
              <div className="mt-1 text-gray-500">
                <Icon size={18} />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-800 text-sm">{title}</p>
                <p className="text-gray-500 text-xs">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Logout Button */}
      <div className="flex justify-center">
        <button
          // onClick={() => setShowLogoutModal(true)}
          onClick={handleLogout}
          className="flex items-center gap-2 px-5 py-2 mt-3 border border-red-200 text-red-600 rounded-md text-sm font-medium hover:bg-red-50 transition-colors"
        >
          <LogOut size={14} />
          Logout
        </button>
      </div>

      {/* Version Info */}
      <p className="text-center text-xs text-gray-400 mt-4">AdSquare v1.0.0</p>
    </div>
  );
}
