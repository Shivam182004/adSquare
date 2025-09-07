import React from 'react';
import ReactDOM from 'react-dom';
import { useForm } from 'react-hook-form';
import { Calendar, DollarSign, Clock } from 'lucide-react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const CreateSlotModal = ({ isOpen, onClose,screenId }) => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
        const payload = {
            ...data,
            screenId: screenId
        }
        try {
            await axios.post(`${API_URL}/api/v1/admin/create-slot`, payload);
            reset();
            onClose();
            alert("Screen created successfully!");
        } catch (error) {
            console.error("Error creating screen", error);
            alert("Failed to create screen.");
        }
        console.log('Slot Data:', data);
        onClose();
        reset(); // Clear form after submission
    };

    if (!isOpen) return null;

    return ReactDOM.createPortal(
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-gray-800 text-white rounded-lg shadow-lg w-96 p-6 relative">
                <h2 className="text-xl text-center font-semibold mb-4">Create Slot for {screenId} </h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="mb-4">
                        <label className="block text-sm mb-1">Date</label>
                        <div className="relative">
                            <input
                                type="date"
                                {...register('date', { required: true })}
                                className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white appearance-none pr-10"
                            />
                            {/* <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white pointer-events-none" /> */}
                        </div>
                        {errors.date && (
                            <p className="text-red-400 text-sm mt-1">Date is required</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm mb-1">Start Time</label>
                        <div className='relative'>
                            <input
                                type="time"
                                {...register('startTime', { required: true })}
                                className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white"
                            />
                            {/* <Clock className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white pointer-events-none" /> */}
                        </div>
                        {errors.startTime && <p className="text-red-400 text-sm mt-1">Start time is required</p>}
                    </div>

                    <div>
                        <label className="block text-sm mb-1">End Time</label>
                        <div className='relative'>
                            <input
                                type="time"
                                {...register('endTime', { required: true })}
                                className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white"
                            />
                            {/* <Clock className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white pointer-events-none" /> */}
                        </div>
                        {errors.endTime && <p className="text-red-400 text-sm mt-1">End time is required</p>}
                    </div>

                    <div>
                        <label className="block text-sm mb-1">Price</label>

                        <input
                            type="number"
                            {...register('price', { required: true, min: 0 })}
                            className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white"
                        />

                        {errors.price && <p className="text-red-400 text-sm mt-1">Valid price is required</p>}
                    </div>

                    <div className="flex justify-end gap-2 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-500"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                        >
                            Create
                        </button>
                    </div>
                </form>
            </div>
        </div>,
        document.body
    );
};

export default CreateSlotModal;
