import React from "react";
import { useForm } from "react-hook-form";
import MapPicker from "./MapPicker";
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const CreateScreenModal = ({ isOpen, onClose }) => {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
        watch,
        setValue,
    } = useForm({
        defaultValues: {
            name: "",
            description: "",
            location_name: "",
            latitude: "",
            longitude: "",
            is_available: true,
        },
    });

    const onSubmit = async (data) => {
        const latitudeNum = parseFloat(data.latitude);
        const longitudeNum = parseFloat(data.longitude);

        if (isNaN(latitudeNum) || isNaN(longitudeNum)) {
            alert("Latitude and Longitude must be valid numbers");
            return;
        }

        const payload = {
            ...data,
            latitude: latitudeNum,
            longitude: longitudeNum,
            is_available: !!data.is_available,
        };

        try {
            await axios.post(`${API_URL}/api/v1/admin/create-screen`, payload);
            reset();
            onClose();
            alert("Screen created successfully!");
        } catch (error) {
            console.error("Error creating screen", error);
            alert("Failed to create screen.");
        }
    };

    if (!isOpen) return null;

    return (
        <>
            <div
                className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm z-40"
                onClick={onClose}
            />
            <div
                className="fixed inset-x-0 bottom-0 max-w-md mx-auto bg-gray-900 rounded-t-xl p-6 shadow-lg z-50 
                  transform transition-transform duration-300 ease-out animate-slide-up overflow-auto"
                style={{ maxHeight: "600px" }}
                onClick={(e) => e.stopPropagation()}
            >
                <h2 className="text-2xl font-semibold text-white mb-6 text-center">
                    Create New Screen
                </h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-white">
                    {/* Name */}
                    <div>
                        <label className="block font-medium text-gray-300">Name *</label>
                        <input
                            type="text"
                            {...register("name", { required: "Name is required" })}
                            className={`mt-1 block w-full rounded-md border px-3 py-2 bg-gray-800 text-white focus:outline-none transition ${errors.name
                                ? "border-red-500 focus:border-red-600"
                                : "border-gray-700 focus:border-blue-500"
                                }`}
                            placeholder="Screen name"
                        />
                        {errors.name && (
                            <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
                        )}
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block font-medium text-gray-300">Description</label>
                        <textarea
                            {...register("description")}
                            rows={2}
                            className="mt-1 block w-full rounded-md border border-gray-700 px-3 py-2 bg-gray-800 text-white focus:outline-none focus:border-blue-500 transition"
                            placeholder="Description (optional)"
                        />
                    </div>

                    {/* Location Name */}
                    <div>
                        <label className="block font-medium text-gray-300">Location Name *</label>
                        <input
                            type="text"
                            {...register("location_name", { required: "Location Name is required" })}
                            className={`mt-1 block w-full rounded-md border px-3 py-2 bg-gray-800 text-white focus:outline-none transition ${errors.location_name
                                ? "border-red-500 focus:border-red-600"
                                : "border-gray-700 focus:border-blue-500"
                                }`}
                            placeholder="Location name"
                        />
                        {errors.location_name && (
                            <p className="text-red-400 text-sm mt-1">{errors.location_name.message}</p>
                        )}
                    </div>

                    {/* Map Picker */}
                    <MapPicker
                        locationName={watch("location_name")}
                        latitude={watch("latitude") || 20.5937}
                        longitude={watch("longitude") || 78.9629}
                        onChange={({ lat, lng }) => {
                            setValue("latitude", lat.toFixed(6));
                            setValue("longitude", lng.toFixed(6));
                        }}
                    />

                    {/* Latitude */}
                    <div>
                        <label className="block font-medium text-gray-300">Latitude *</label>
                        <input
                            type="text"
                            readOnly
                            {...register("latitude", { required: "Latitude is required" })}
                            className={`mt-1 block w-full rounded-md border px-3 py-2 bg-gray-800 text-white cursor-not-allowed transition ${errors.latitude
                                ? "border-red-500 focus:border-red-600"
                                : "border-gray-700 focus:border-blue-500"
                                }`}
                            placeholder="Auto-filled by map"
                        />
                        {errors.latitude && (
                            <p className="text-red-400 text-sm mt-1">{errors.latitude.message}</p>
                        )}
                    </div>

                    {/* Longitude */}
                    <div>
                        <label className="block font-medium text-gray-300">Longitude *</label>
                        <input
                            type="text"
                            readOnly
                            {...register("longitude", { required: "Longitude is required" })}
                            className={`mt-1 block w-full rounded-md border px-3 py-2 bg-gray-800 text-white cursor-not-allowed transition ${errors.longitude
                                ? "border-red-500 focus:border-red-600"
                                : "border-gray-700 focus:border-blue-500"
                                }`}
                            placeholder="Auto-filled by map"
                        />
                        {errors.longitude && (
                            <p className="text-red-400 text-sm mt-1">{errors.longitude.message}</p>
                        )}
                    </div>

                    {/* Is Available */}
                    <div className="flex flex-row justify-between items-center mb-4">
                        <label className="font-medium text-gray-300">Is Available *</label>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                {...register("is_available")}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-600 rounded-full peer peer-checked:bg-green-500 transition duration-300 peer-focus:ring-2 peer-focus:ring-blue-500 peer-focus:ring-offset-2"></div>
                            <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 peer-checked:translate-x-5"></div>
                            <span className="ml-3 font-medium text-gray-300">
                                {watch("is_available") ? "Yes" : "No"}
                            </span>
                        </label>
                    </div>

                    {/* Footer Buttons */}
                    <div className="flex justify-end space-x-4 pt-4 border-t border-gray-700">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 rounded-md border border-gray-500 text-gray-300 hover:bg-gray-800 transition"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`px-6 py-2 rounded-md text-white transition ${isSubmitting ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
                                }`}
                        >
                            {isSubmitting ? "Creating..." : "Create"}
                        </button>
                    </div>
                </form>
            </div>

            <style>{`
                @keyframes slide-up {
                    0% {
                        transform: translateY(100%);
                    }
                    100% {
                        transform: translateY(0);
                    }
                }
                .animate-slide-up {
                    animation: slide-up 0.3s ease forwards;
                }
            `}</style>
        </>
    );
};




