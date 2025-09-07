import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const bookSlot = createAsyncThunk(
    'booking/bookSlot',
    async (bookingData, { rejectWithValue }) => {
        try {
            const { screenId, slotId, adDetails, adImage, campaignName } = bookingData;
            const formData = new FormData();
            formData.append('adDetails', adDetails);
            formData.append('campaignName', campaignName);
            if (adImage instanceof File) {
                formData.append('adImage', adImage);
            } else if (typeof adImage === 'string') {
                formData.append('adImageUrl', adImage); 
            } else {
                throw new Error('Invalid adImage type');
            }
            const token = localStorage.getItem('token');
            const url = `${API_URL}/api/v1/bookings/book-slot?screenId=${screenId}&slotId=${slotId}`;
            const response = await axios.post(url, formData, {
                headers: {
                    Authorization: token,
                },
            });
            return response.data.response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || 'Booking failed');
        }
    }
);


export const verifyPayment = createAsyncThunk(
    'booking/verifyPayment',
    async ({ bookingId, razorpayOrderId, razorpayPaymentId, razorpaySignature }, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.post(
                `${API_URL}/api/v1/bookings/verify-payment`,
                {
                    razorpayPaymentId,
                    razorpayOrderId,
                    razorpaySignature,
                    bookingId,
                },
                {
                    headers: {
                        Authorization: token,
                    }
                }
            );
            return res.data.response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || 'Payment verification failed');
        }
    }
);

const bookingSlice = createSlice({
    name: 'booking',
    initialState: {
        bookingData: null,
        formData: {
            campaignName: '',
            adDetails: '',
            adImage: null,
        },
        status: 'idle',
        error: null,
        message: '',
        selectedScreenDetails: {
            screenId: null,
            slotId: null,
            date: null,
            startTime: null,
            endTime: null,
            screenName: '',
            location: '',
            price: ''
        },
    },
    reducers: {
        setFormData: (state, action) => {
            state.formData = action.payload;
        },
        clearFormData: (state) => {
            state.formData = {
                campaignName: '',
                adDetails: '',
                adImage: null,
            };
        },
        clearBookingData: (state) => {
            state.bookingData = null;
            state.message = '';
        },
        clearBookingError: (state) => {
            state.error = null;
        },
        setScreenDetails: (state, action) => {
            state.selectedScreenDetails = action.payload;
        },
        clearScreenDetails: (state) => {
            state.selectedScreenDetails = {
                screenId: null,
                slotId: null,
                date: null,
                startTime: null,
                endTime: null,
                screenName: '',
                location: '',
                price: ''
            };
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(bookSlot.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(bookSlot.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.bookingData = action.payload;
                state.message = action.payload.message;
            })
            .addCase(bookSlot.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload || action.error.message;
            });
    },
});

export const {
    setFormData,
    clearFormData,
    clearBookingData,
    clearBookingError,
    setScreenDetails,
    clearScreenDetails,
} = bookingSlice.actions;

export default bookingSlice.reducer;

export const selectBookingData = (state) => state.booking.bookingData;
export const selectBookingStatus = (state) => state.booking.status;
export const selectBookingError = (state) => state.booking.error;
export const selectBookingMessage = (state) => state.booking.message;
export const selectScreenDetails = (state) => state.booking.selectedScreenDetails;
export const selectBookingFormData = (state) => state.booking.formData;
