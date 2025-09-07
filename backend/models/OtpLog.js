import mongoose from "mongoose";

const OtpLogSchema = new mongoose.Schema(
    {
        id: { type: String, required: true, unique: true, index: true }, // Unique OTP ID
        email: { type: String, required: true, lowercase: true, index: true },
        otp: { type: String, required: true },
        is_verified: { type: Boolean, default: false },
        is_expired: { type: Boolean, default: false },
        created_at: { type: Date, default: () => new Date(), index: true },
        expires_at: { type: Date, required: true },
        updated_at: { type: Date, default: null },
    },
    {
        collection: "access_otp_logs",
        versionKey: false,
    }
);

// Index to quickly find latest OTP per email
OtpLogSchema.index({ email: 1, created_at: -1 });

export default mongoose.model("OtpLog", OtpLogSchema);
