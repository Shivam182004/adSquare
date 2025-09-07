import mongoose from "mongoose";

const interestedPersonSchema = new mongoose.Schema(
    {
        company: { type: String, trim: true },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        firstName: { type: String, required: true, trim: true },
        lastName: { type: String, required: true, trim: true },
        goals: { type: String, trim: true },
        monthlyAdSpend: { type: String, required: true },
    },
    { timestamps: true }
);

export default mongoose.model("InterestedPerson", interestedPersonSchema);
