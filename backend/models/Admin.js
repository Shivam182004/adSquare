import mongoose from "mongoose";

const AdminSchema = new mongoose.Schema(
    {
        adminId: { type: String, unique: true },
        name: { type: String, required: true },
        email: { type: String, unique: true, required: true },
        passwordHash: { type: String, required: true },
    },
    { timestamps: true }
);

export default mongoose.model("Admin", AdminSchema);
