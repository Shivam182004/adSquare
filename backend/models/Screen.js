import mongoose from "mongoose";

// Sub-schema for individual slots within a screen
const SlotSchema = new mongoose.Schema(
    {
        slotId: { type: String, required: true },
        startTime: { type: String },
        endTime: { type: String },
        price: { type: Number },
        date: { type: String },
        isBooked: { type: Boolean, default: false },
        bookings: [
            {
                bookingId: { type: String },
                userId: { type: String },
                adImageUrl: { type: String },
                adVideoUrl: { type: String },
                adDetails: { type: String },
                status: { type: String, default: "PENDING" },
            },
        ],
    },
    { _id: false } // prevent automatic _id for subdocuments
);

const ScreenSchema = new mongoose.Schema(
    {
        screenId: { type: String, unique: true, required: true },
        name: { type: String },
        description: { type: String },
        location_name: { type: String },
        latitude: { type: Number },
        longitude: { type: Number },
        is_available: { type: Boolean, default: true },
        photoId: { type: mongoose.Schema.Types.ObjectId },
        daily_traffic: { type: String },
        screen_size: { type: String },
        screen_type: { type: String },
        screen_resolution: { type: String },
        supported_format: { type: String },
        specifications: { type: String },
        slots: [SlotSchema], // embed slots directly
    },
    { collection: "screens", versionKey: false, timestamps: true }
);

export default mongoose.model("Screen", ScreenSchema);
