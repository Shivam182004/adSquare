import mongoose from "mongoose";
import { getGridFSBucket } from "../config/gridfsClient.js";

export const getFileById = async (req, res) => {
    try {
        const gfsBucket = getGridFSBucket();
        const fileId = new mongoose.Types.ObjectId(req.params.id);

        const downloadStream = gfsBucket.openDownloadStream(fileId);

        // Set Content-Type from file metadata
        downloadStream.on("file", (file) => {
            res.set("Content-Type", file.contentType || "application/octet-stream");
        });

        // Handle file not found
        downloadStream.on("error", () => {
            res.status(404).json({ error: "File not found" });
        });

        // Stream file to client
        downloadStream.pipe(res);
    } catch (error) {
        console.error("File fetch error:", error);
        res.status(500).json({ error: "Error fetching file" });
    }
};
