import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
    {
        userId: { type: String, required: true, unique: true, index: true },
        email: { type: String, required: true, unique: true, lowercase: true, index: true },
        name: { type: String, required: true, trim: true },
        passwordHash: { type: String, required: true },
        phone: { type: String, default: null },
        businessName: { type: String, default: null },
        referralCode: { type: String, required: true, unique: true, index: true },
        referredBy: { type: String, default: null },
        is_active: { type: Boolean, default: true },
    },
    {
        collection: "users",
        versionKey: false,
        timestamps: true,
    }
);

export default mongoose.model("User", UserSchema);
