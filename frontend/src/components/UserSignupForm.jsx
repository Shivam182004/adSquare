import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, User, Phone, Layers } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast, Slide } from "react-toastify";
import { useDispatch } from "react-redux";
import { signupUser } from "../store/slices/userSlice";
import { authService } from "../services/user/userAuthServices";
import { SuccessToast } from "./SuccessToast";
import { ErrorToast } from "./ErrorToast";

export const UserSignupForm = () => {
  const [step, setStep] = useState(1);
  const [showOTP, setShowOTP] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [formData, setFormData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [isVerifyingEmail, setIsVerifyingEmail] = useState(false);
  const otpRefs = useRef([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    formState: { errors },
  } = useForm();

  const handleVerifyClick = async () => {
    const isValid = await trigger("email");
    if (!isValid) return;

    setIsVerifyingEmail(true); // Start loading
    setOtp(["", "", "", "", "", ""]);

    try {
      const email = getValues("email");
      await authService.sendEmailOtp(email);

      setShowOTP(true);
      setTimeout(() => otpRefs.current[0]?.focus(), 100);

      toast(<SuccessToast message={"OTP sent"} />, {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        transition: Slide,
      });
    } catch (error) {
      if (error.errors?.title === "Already Exists") {
        toast(<ErrorToast message="User already exists" />, {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          transition: Slide,
        });
      } else {
        toast(<ErrorToast message={error.errors?.title || "Failed to send OTP"} />, {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          transition: Slide,
        });
      }
    } finally {
      setIsVerifyingEmail(false); // End loading
    }
  };

  const handleOtpChange = async (index, value) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }

    if (newOtp.every((digit) => digit !== "")) {
      const otpValue = newOtp.join("");
      const email = getValues("email");

      await authService
        .verifyEmailOtp({ email, otp: otpValue })
        .then((res) => {
          if (res?.response?.status === 200) {
            toast(<SuccessToast message={"Email Verified"} />, {
              position: "top-center",
              autoClose: 3000,
              hideProgressBar: true,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              transition: Slide,
            });
            setShowOTP(false);
            setIsEmailVerified(true);
          } else {
            toast(<ErrorToast message={"Invalid OTP"} />, {
              position: "top-center",
              autoClose: 3000,
              hideProgressBar: true,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              transition: Slide,
            });
          }
        })
        .catch((err) => {
          toast(<ErrorToast message={"Invalid OTP"} />, {
            position: "top-center",
            autoClose: 3000,
            hideProgressBar: true,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            transition: Slide,
          });
        });
    }
  };

  const handleStep1Submit = (data) => {
    if (!isEmailVerified) {
      toast(<ErrorToast message="Please verify your email first." />, {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        transition: Slide,
      });
      return;
    }
    setFormData({
      ...data,
    });
    setStep(2);
  };

  const handleStep2Submit = async (businessData) => {
    setIsSubmitting(true);

    const payload = {
      ...formData,
      ...businessData,
      referralCode:
        businessData.referralCode?.trim() === ""
          ? null
          : businessData.referralCode,
    };

    try {
      const result = await dispatch(signupUser(payload)).unwrap();
      toast(<SuccessToast message={"Registration completed successfully! Redirecting to login..."} />, {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        transition: Slide,
      });

      setTimeout(() => {
        navigate("/login");
      }, 1500);

      console.log("Signup result:", result);
    } catch (error) {
      toast(<ErrorToast message={"Registration failed"} />, {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        transition: Slide,
      });
      console.error("Signup error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      const newOtp = [...otp];

      if (otp[index] === "") {
        if (index > 0) {
          otpRefs.current[index - 1]?.focus();
          newOtp[index - 1] = "";
        }
      } else {
        newOtp[index] = "";
      }
      setOtp(newOtp);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-3 py-6 bg-gray-100">
      <div className="w-full max-w-md bg-white shadow-lg rounded-3xl py-10 px-6 space-y-8">
        {/* Logo and Heading */}
        <div className="text-center">
          <img
            src="/logo512.svg"
            alt="AdSquare Logo"
            className="mx-auto w-16 h-16 rounded-full shadow-md"
          />
          <h1 className="text-2xl font-bold text-gray-800 mt-5">Create Your Account</h1>
          <p className="text-gray-500 mt-2 text-sm">Join AdSquare to book digital billboards</p>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-center space-x-4">
          {/* Step 1 */}
          <div className="flex items-center space-x-2">
            <div className={`h-8 w-8 flex items-center justify-center rounded-full border-2 text-sm font-bold
          ${step === 1 ? "border-blue-600 bg-blue-100 text-blue-600" : "border-gray-300 text-gray-400"}`}>
              1
            </div>
            <span className={`text-sm font-medium whitespace-nowrap ${step === 1 ? "text-blue-600" : "text-gray-400"}`}>
              Basic Info
            </span>
          </div>

          {/* Connector Line */}
          <div className="flex-1 h-0.5 bg-gray-300 max-w-[20px]"></div>

          {/* Step 2 */}
          <div className="flex items-center space-x-2">
            <div className={`h-8 w-8 flex items-center justify-center rounded-full border-2 text-sm font-bold
          ${step === 2 ? "border-blue-600 bg-blue-100 text-blue-600" : "border-gray-300 text-gray-400"}`}>
              2
            </div>
            <span className={`text-sm font-medium whitespace-nowrap ${step === 2 ? "text-blue-600" : "text-gray-400"}`}>
              Business Details
            </span>
          </div>
        </div>

        {/* Step 1 Form */}
        {step === 1 && (
          <form onSubmit={handleSubmit(handleStep1Submit)} className="space-y-4 max-w-sm mx-auto">
            {/* Full Name */}
            <div className="relative">
              <User className="absolute top-3 left-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Full Name (as per PAN)"
                {...register("name", { required: "Full name is required" })}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-gray-100 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
            </div>

            {/* Email and Verify Button */}
            <div className="flex  items-center">
              <div className="relative w-full">
                <Mail className="absolute top-3 left-3 text-gray-400" size={20} />
                <input
                  type="email"
                  placeholder="your@email.com"
                  {...register("email", { required: "Email is required" })}
                  className="w-full pl-10 pr-4 py-2 rounded-l-xl bg-gray-100 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
              <button
                type="button"
                onClick={handleVerifyClick}
                disabled={isEmailVerified || isVerifyingEmail}
                className={`px-3 h-10 rounded-r-xl text-white text-sm transition-transform hover:scale-105
    ${isEmailVerified ? "bg-gray-400 cursor-not-allowed" :
                    isVerifyingEmail ? "bg-blue-400 cursor-wait" :
                      "bg-blue-700"}`}
              >
                {isEmailVerified ? "Verified" : isVerifyingEmail ? "Verifying..." : "Verify"}
              </button>

            </div>
            {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}

            {/* OTP */}
            {showOTP && (
              <div className="flex justify-center gap-2">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength={1}
                    value={digit}
                    ref={(el) => (otpRefs.current[index] = el)}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(e, index)}
                    className="w-10 h-10 text-center text-base border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                ))}
              </div>
            )}

            {/* Phone */}
            <div className="relative">
              <Phone className="absolute top-3 left-3 text-gray-400" size={20} />
              <input
                type="tel"
                placeholder="Phone number"
                {...register("phone", {
                  required: "Phone number is required",
                  pattern: {
                    value: /^[0-9]{10}$/,
                    message: "Enter a valid 10-digit phone number",
                  },
                })}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-gray-100 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
              {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
            </div>

            {/* Password */}
            <div className="relative">
              <Lock className="absolute top-3 left-3 text-gray-400" size={20} />
              <input
                type="password"
                placeholder="Password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-gray-100 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
            </div>

            {/* Next Button */}
            <button
              type="submit"
              className="w-full py-2 rounded-lg bg-blue-700 text-white hover:scale-105 transition-transform text-sm"
            >
              Next
            </button>
            {/* Terms and Conditions */}
            <div className="gap-8 flex flex-col">
              <div className="text-center text-xs text-gray-500 max-w-sm mx-auto px-2">
                By signing up, you agree to our{" "}
                <span className="text-blue-600 font-medium cursor-pointer hover:underline">
                  Terms of Service
                </span>{" "}
                and{" "}
                <span className="text-blue-600 font-medium cursor-pointer hover:underline">
                  Privacy Policy
                </span>
              </div>

              {/* Already have an account */}
              <div className="text-center text-sm text-gray-600  ">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  Log In
                </Link>
              </div>
            </div>
          </form>
        )}

        {/* Step 2 Form */}
        {step === 2 && (
          <form onSubmit={handleSubmit(handleStep2Submit)} className="space-y-4 max-w-sm mx-auto">
            <div className="relative">
              <Layers className="absolute top-3 left-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Business Name"
                {...register("businessName", { required: "Business name is required" })}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-gray-100 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
              {errors.businessName && <p className="text-red-500 text-sm mt-1">{errors.businessName.message}</p>}
            </div>

            <input
              type="text"
              placeholder="Referral Code (Optional)"
              {...register("referralCode")}
              className="w-full pl-4 pr-4 py-2 rounded-xl bg-gray-100 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />

            <button
              type="submit"
              className={`w-full py-2 rounded-xl text-white text-sm ${isSubmitting ? "bg-gray-400 cursor-not-allowed" : "bg-blue-700"}`}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
