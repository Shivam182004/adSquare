import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorBoundary from "../components/ErrorBoundary";
import ProtectedRoute from "./ProtectedRoutes";
import MainLayout from "../components/MainLayout";
import { SearchBillboard } from "../pages/SearchBillboard";
import { CreateCampaign } from "../pages/CreateCampaign";
import BillboardDetails from "../pages/BillboardDetails";
import CampaignDetails from "../pages/CampaignDetails";
import AllCampaignsPage from "../pages/AllCampaignsPage";
import BookingPage from "../pages/BookingPage";
import { BookingSuccess } from "../pages/BookingSuccess";
import { FailedBooking } from "../pages/FailedBooking";
import LandingPage from "../pages/LandingPage";
import ScreenPage from "../pages/ScreenPage";
import BookingCardsList from "../components/BookingCardsList";

// Lazy load pages for better performance
const SignupPage = lazy(() => import("../pages/SignupPage"));
const AdminLogin = lazy(() => import("../pages/adminLogin"));
const AdminDashboard = lazy(() => import("../pages/AdminDashboard"));
const HomePage2 = lazy(() => import("../pages/HomePage2"));
const UploadAd = lazy(() => import("../pages/UploadAd"));
const Profile = lazy(() => import("../pages/Profile"));
const LoginPage = lazy(() => import("../pages/LoginPage"));
const Campaign = lazy(() => import("../pages/Campaign"));
export const AppRoutes = () => {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <ErrorBoundary>
        <Routes>
          {/* Public routes no layout*/}
          <Route path="/adminLogin" element={<AdminLogin />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<LandingPage />} />
          <Route path="/screen" element={<ScreenPage />} />


          {/* Admin routes */}
          <Route path="/dashboard" element={<AdminDashboard />} />

          {/* Protected routes with MainLayout */}
          <Route element={<MainLayout />}>
            <Route element={<ProtectedRoute />}>
              <Route path="/home" element={<HomePage2 />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/create" element={<CreateCampaign />} />
              <Route path="/create-ad" element={<UploadAd />} />
              <Route path="/search" element={<SearchBillboard />} />
              <Route path="/campaign" element={<Campaign />} />
              <Route path="/campaign/:id" element={<CampaignDetails />} />
              <Route path="/billboard/:id" element={<BillboardDetails />} />
              <Route path="/book-slot" element={<BookingPage />} />
              <Route path="/booking-success" element={<BookingSuccess />} />
              <Route path="/booking-failure" element={<FailedBooking />} />
            </Route>
          </Route>
        </Routes>
      </ErrorBoundary>
    </Suspense>
  );
};
