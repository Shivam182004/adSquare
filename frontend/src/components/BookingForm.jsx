import React, { useState, useRef, useEffect } from "react";
import { Form, set, useForm } from "react-hook-form";
import {
    UploadCloud,
    Sparkles,
    Image,
    Video,
    ClipboardList,
    CheckCircle,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
    bookSlot,
    setFormData,
    verifyPayment,
} from "../store/slices/bookSlice";
import { toast, Slide } from "react-toastify";
import { SuccessToast } from "../components/SuccessToast";
import { ErrorToast } from "../components/ErrorToast";
import { loadRazorpayScript } from "../utils/helper";
import { FormStep2 } from "./FormStep2";
import { useNavigate } from "react-router-dom";
import { InlineSpinner } from "./InlineSpinner";

const RAZORPAY_KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID;

export default function BookingForm() {
    const {
        register,
        handleSubmit,
        setValue,
        getValues,
        trigger,
        formState: { errors },
    } = useForm();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [selectedMode, setSelectedMode] = useState("upload");
    const [mediaType, setMediaType] = useState("image");
    const [uploadedFile, setUploadedFile] = useState();
    const [approving, setApproving] = useState(false);
    const [approved, setApproved] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const booking = useSelector((state) => state.booking);

    useEffect(() => {
        console.log("Booking state updated:", booking);
    }, [booking]);

    useEffect(() => {
        loadRazorpayScript().then((loaded) => {
            if (!loaded) {
                console.error("Failed to load Razorpay SDK");
            }
        });
    }, []);

    const handleCreateClick = () => {
        setApproving(true);
        setTimeout(() => {
            setApproving(false);
            setApproved(true);
        }, 5000);
    };

    const onSubmit = (data) => {
        if (data.uploadMode === "upload" && uploadedFile) {
            data.adImage = uploadedFile;
        } else if (data.uploadMode === "ai" && data.generatedImage) {
            data.adImage = data.generatedImage;
        }
        dispatch(setFormData(data));
        setStep(3);
    };

    const { formData, selectedScreenDetails } = useSelector(
        (state) => state.booking
    );
    const handleConfirmBooking = async () => {
        if (!selectedScreenDetails.screenId || !selectedScreenDetails.slotId) {
            toast(<ErrorToast message="Select screen and slot" />, {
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
        if (
            (formData.uploadMode === "upload" && !formData.adImage) ||
            (formData.uploadMode === "ai" && !formData.generatedImage)
        ) {
            toast(<ErrorToast message="Upload an Image" />, {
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

        const payload = {
            screenId: selectedScreenDetails.screenId,
            slotId: selectedScreenDetails.slotId,
            adDetails: formData.adDetails,
            campaignName: formData.campaignName,
            adImage: formData.adImage,
        };

        try {
            setLoading(true);
            const resultAction = await dispatch(bookSlot(payload));

            if (bookSlot.fulfilled.match(resultAction)) {
                const { razorpayOrderId, bookingId, amount, currency } =
                    resultAction.payload;
                console.log(resultAction.payload);

                // Step 2: Open Razorpay payment popup
                const options = {
                    key: RAZORPAY_KEY_ID, // Your Razorpay key id here
                    amount: amount * 100, // amount already in paisa (e.g. 10000)
                    currency: currency || "INR",
                    name: "Ad Booking",
                    description: "Payment for booking slot",
                    order_id: razorpayOrderId,
                    handler: async function (response) {
                        // Step 3: Verify payment after success
                        try {
                            const verifyAction = await dispatch(
                                verifyPayment({
                                    bookingId,
                                    razorpayOrderId,
                                    razorpayPaymentId: response.razorpay_payment_id,
                                    razorpaySignature: response.razorpay_signature,
                                })
                            );

                            if (verifyPayment.fulfilled.match(verifyAction)) {
                                toast(<SuccessToast message={"Payment successful"} />, {
                                    position: "top-center",
                                    autoClose: 3000,
                                    hideProgressBar: true,
                                    closeOnClick: true,
                                    pauseOnHover: true,
                                    draggable: true,
                                    transition: Slide,
                                });
                                navigate("/booking-success");
                            } else {
                                toast(
                                    <ErrorToast
                                        message={
                                            verifyAction.payload?.error ||
                                            "Payment verification failed"
                                        }
                                    />,
                                    {
                                        position: "top-center",
                                        autoClose: 3000,
                                        hideProgressBar: true,
                                        closeOnClick: true,
                                        pauseOnHover: true,
                                        draggable: true,
                                        transition: Slide,
                                    }
                                );
                                navigate("/booking-failure");
                            }
                        } catch (verifyErr) {
                            console.error("Payment verification error:", verifyErr);
                            toast(<ErrorToast message="Payment verification error" />, {
                                position: "top-center",
                                autoClose: 3000,
                                hideProgressBar: true,
                                closeOnClick: true,
                                pauseOnHover: true,
                                draggable: true,
                                transition: Slide,
                            });
                        }
                    },
                    prefill: {
                        email: "user@example.com", // Optional: replace with actual user data
                        contact: "9999999999", // Optional: replace with actual user data
                    },
                    theme: { color: "#3399cc" },
                };

                const rzp = new window.Razorpay(options);
                rzp.open();
            } else {
                toast(
                    <ErrorToast
                        message={resultAction.payload?.message || "Booking failed"}
                    />,
                    {
                        position: "top-center",
                        autoClose: 3000,
                        hideProgressBar: true,
                        closeOnClick: true,
                        pauseOnHover: true,
                        draggable: true,
                        transition: Slide,
                    }
                );
            }
        } catch (error) {
            console.error("Booking error:", error);
            toast(<ErrorToast message="Something went wrong" />, {
                position: "top-center",
                autoClose: 3000,
                hideProgressBar: true,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                transition: Slide,
            });
            setIsLoading(false);
        }
    };

    const handleNext = async () => {
        let fieldsToValidate = [];
        if (step === 1) fieldsToValidate = ["campaignName", "adDetails"];
        if (step === 2 && selectedMode === "upload") fieldsToValidate = ["adFile"];
        if (step === 2 && selectedMode === "ai") fieldsToValidate = ["prompt"];
        if (step === 3) fieldsToValidate = ["paymentInfo"];

        const valid = await trigger(fieldsToValidate);
        if (valid) setStep((prev) => prev + 1);
    };

    const handleBack = () => setStep((prev) => prev - 1);
    const steps = [
        { number: 1, label: "Campaign Info" },
        { number: 2, label: "Upload Ad" },
        { number: 3, label: "Payment" },
    ];

    return (
        <div className="max-w-xl mx-auto bg-white rounded-xl p-6 mt-10 pb-20">
            <h2 className="text-xl font-semibold text-center text-blue-600 mb-6">
                Book your slot
            </h2>

            {/* Step Indicator */}
            <div className="flex items-center justify-center space-x-0 ">
                {steps.map((s, index) => (
                    <React.Fragment key={s.number}>
                        <div className="flex flex-col items-center gap-1 min-w-[80px]">
                            <div
                                className={`h-12 w-12 flex items-center justify-center rounded-full border-2 bg-white ${step === s.number
                                    ? "text-white border-blue-600"
                                    : "text-gray-400 border-gray-300"
                                    }`}
                            >
                                <div
                                    className={`h-10 w-10 flex items-center justify-center rounded-full border-2 font-bold text-sm transition-all duration-200 ease-in-out ${step === s.number
                                        ? "bg-blue-600 text-white border-blue-600"
                                        : "bg-white text-gray-400 border-gray-300"
                                        }`}
                                >
                                    {step > s.number ? "✓" : s.number}
                                </div>
                            </div>
                            <span
                                className={`text-sm ${step === s.number
                                    ? "text-blue-600 font-semibold"
                                    : "text-gray-400"
                                    }`}
                            >
                                {s.label}
                            </span>
                        </div>
                        {index < steps.length - 1 && (
                            <div
                                className={`h-1 flex-1 mx-0 transition-all duration-200 ease-in-out ${step > s.number ? "bg-blue-500" : "bg-gray-200"
                                    }`}
                            />
                        )}
                    </React.Fragment>
                ))}
            </div>

            {/* Form */}
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="max-w-md mx-auto bg-white  rounded-xl mt-10  space-y-6"
            >
                {step === 1 && (
                    <>
                        <div>
                            <label className="block text-sm font-medium">Campaign Name</label>
                            <input
                                {...register("campaignName", {
                                    required: "Campaign name is required",
                                })}
                                placeholder="Enter campaign name"
                                className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-blue-500"
                            />
                            {errors.campaignName && (
                                <p className="text-red-500 text-sm">
                                    {errors.campaignName.message}
                                </p>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium">Ad Details</label>
                            <textarea
                                {...register("adDetails", {
                                    required: "Ad details are required",
                                })}
                                rows={3}
                                placeholder="Enter ad description"
                                className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-blue-500"
                            />
                            {errors.adDetails && (
                                <p className="text-red-500 text-sm">
                                    {errors.adDetails.message}
                                </p>
                            )}
                        </div>
                    </>
                )}

                {step === 2 && (
                    <FormStep2
                        register={register}
                        errors={errors}
                        setValue={setValue}
                        getValues={getValues}
                        uploadedFile={uploadedFile}
                        setUploadedFile={setUploadedFile}
                    />
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between items-end pt-6">
                    {step > 1 && step < 3 && (
                        <button
                            type="button"
                            onClick={handleBack}
                            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                        >
                            Back
                        </button>
                    )}

                    {step === 1 && (
                        <button
                            type="button"
                            onClick={handleNext}
                            className="ml-auto px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                        >
                            Next
                        </button>
                    )}

                    {step === 2 && (
                        <div className="ml-auto flex flex-col items-end space-y-2">
                            {!approved ? (
                                <button
                                    type="button"
                                    onClick={handleCreateClick}
                                    disabled={approving}
                                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2"
                                >
                                    {approving ? (
                                        <>
                                            <InlineSpinner />
                                            Approving as per T&C...
                                        </>
                                    ) : (
                                        "Get approved"
                                    )}
                                </button>
                            ) : (
                                <div className="flex flex-col items-end gap-2">
                                    <div className="flex items-center text-green-600 gap-2">
                                        <CheckCircle className="w-5 h-5" />
                                        <span className="font-medium">Approved successfully!</span>
                                    </div>
                                    <button
                                        type="submit"
                                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                                    >
                                        Proceed to Payment
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </form>

            {step === 3 && (
                <>
                    {/* Booking Summary Inline */}
                    <div className=" rounded-2xl border border-blue-100 bg-white p-6 shadow-lg">
                        <h3 className="text-xl font-bold text-blue-700 mb-4 text-center border-b pb-2">
                            <ClipboardList className="inline-block mr-2" size={20} />
                            Booking Summary
                        </h3>
                        <div className="space-y-3 text-sm text-gray-800">
                            <div className="flex justify-between">
                                <span className="font-medium">Campaign Name:</span>
                                <span>{formData?.campaignName}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="font-medium">Ad Details:</span>
                                <span>{formData?.adDetails}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="font-medium">Mode:</span>
                                <span className="capitalize">{formData?.uploadMode}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="font-medium">Type:</span>
                                <span>{formData?.mediaType}</span>
                            </div>

                            {formData?.uploadMode === "upload" && uploadedFile && (
                                <div className="flex justify-between">
                                    <span className="font-medium">File:</span>
                                    <span className="truncate max-w-[60%] text-blue-600">
                                        {uploadedFile.name}
                                    </span>
                                </div>
                            )}

                            {formData?.generatedImage && (
                                <div className="flex justify-between">
                                    <span className="font-medium">AI Image:</span>
                                    <span className="text-blue-600 truncate max-w-[60%]">
                                        {formData.generatedImage}
                                    </span>
                                </div>
                            )}

                            <div className="flex justify-between border-t pt-3 mt-3 font-semibold text-base">
                                <span>Total Price:</span>
                                <span className="text-green-600">
                                    ₹ {selectedScreenDetails?.price}
                                </span>
                            </div>
                        </div>
                    </div>
                    {/* Back + Confirm Buttons */}
                    <div className="flex justify-between mt-8 ">
                        <button
                            type="button"
                            onClick={handleBack}
                            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                        >
                            Back
                        </button>
                        <button
                            type="button"
                            onClick={handleConfirmBooking}
                            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                            disabled={loading}
                        >
                            {loading ? "Processing ..." : "Confirm Booking"}
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}
