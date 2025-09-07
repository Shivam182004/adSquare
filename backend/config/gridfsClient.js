import mongoose from "mongoose";
import { GridFSBucket } from "mongodb";

let gfsBucket;

// Initialize GridFS bucket
export const connectGridFS = () => {
    const db = mongoose.connection.db;
    if (!db) throw new Error("MongoDB not connected");

    gfsBucket = new GridFSBucket(db, { bucketName: "uploads" });
    console.log("✅ GridFS initialized");
};

// Get GridFS bucket instance
export const getGridFSBucket = () => {
    if (!gfsBucket) throw new Error("GridFS not initialized");
    return gfsBucket;
};
