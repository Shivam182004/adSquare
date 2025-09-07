import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema(
  {
    bookingId: { type: String, unique: true, required: true },
    userId: { type: String, required: true },
    email: { type: String, required: true, index: true },
    screenId: { type: String, required: true },
    slotId: { type: String, required: true },
    price: { type: Number, required: true, min: 0 }, // Ensures non-negative price
    campaignName: { type: String, required: true },
    adDetails: { type: String, required: true },
    adImageUrl: String,
    adVideoUrl: String,
    razorpayOrderId: String,
    razorpayPaymentId: String,
    status: { type: String, default: "PENDING", enum: ["PENDING", "CONFIRMED", "CANCELLED"] },
  },
  { timestamps: true }
);

export default mongoose.model("Booking", BookingSchema);
