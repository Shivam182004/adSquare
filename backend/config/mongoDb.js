import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

// Connect to MongoDB
const connectDB = async () => {
    try {
        if (!process.env.MONGO_URI) throw new Error("MONGO_URI missing");

        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 15000,
            maxPoolSize: 10,
            autoIndex: true,
        });

        console.log("MongoDB connected");
    } catch (err) {
        console.error("MongoDB connection error:", err?.message || err);
        process.exit(1);
    }
};

export default connectDB;
