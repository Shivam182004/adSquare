import { useState, useEffect } from "react";
import { UploadCloud, Sparkles, Image, Video } from "lucide-react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { toast } from "react-toastify";

const API_URL = import.meta.env.VITE_API_URL;

export const FormStep2 = ({ register, errors, setValue, getValues, uploadedFile, setUploadedFile }) => {
    const [selectedMode, setSelectedMode] = useState("upload"); // "upload" or "ai"
    const [mediaType, setMediaType] = useState("image"); // "image" or "video"
    const [isGenerating, setIsGenerating] = useState(false);
    const [aiImageUrl, setAiImageUrl] = useState(null);

    useEffect(() => {
        setValue("uploadMode", selectedMode);
    }, [selectedMode, setValue]);

    useEffect(() => {
        setValue("mediaType", mediaType);
    }, [mediaType, setValue]);

    const handleGenerateImage = async () => {
        const prompt = getValues("prompt");
        if (!prompt) return;
        try {
            setIsGenerating(true);
            const token = localStorage.getItem("token");
            const res = await axios.post(
                `${API_URL}/api/v1/bookings/create-image`,
                { adPrompt: prompt },
                {
                    headers: {
                        Authorization: token,
                    },
                }
            );
            const imageUrl = res.data?.response?.data?.adImageUrl;
            if (imageUrl) {
                setAiImageUrl(imageUrl);
                setValue("generatedImage", imageUrl);
            }
        } catch (err) {
            toast.error(err?.response?.data?.message || "Failed to generate image");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <>
            <input type="hidden" {...register("uploadMode")} value={selectedMode} />
            <input type="hidden" {...register("mediaType")} value={mediaType} />
            <input type="hidden" {...register("generatedImage")} value={aiImageUrl || ""} />

            {/* Mode selection */}
            <div className="flex border p-1 rounded bg-gray-100 gap-2 mt-4">
                <button
                    type="button"
                    onClick={() => setSelectedMode("upload")}
                    className={`flex items-center justify-center gap-2 flex-1 p-2 rounded transition ${selectedMode === "upload" ? "bg-white text-blue-600 font-semibold shadow" : "text-gray-600"
                        }`}
                >
                    <UploadCloud size={18} /> Upload
                </button>
                <button
                    type="button"
                    onClick={() => setSelectedMode("ai")}
                    className={`flex items-center justify-center gap-2 flex-1 p-2 rounded transition ${selectedMode === "ai" ? "bg-white text-blue-600 font-semibold shadow" : "text-gray-600"
                        }`}
                >
                    <Sparkles size={18} /> AI Generator
                </button>
            </div>

            {/* Media Type selection */}
            <div className="flex gap-2 mt-4">
                <button
                    type="button"
                    onClick={() => setMediaType("image")}
                    className={`flex items-center justify-center gap-2 flex-1 py-2 rounded transition ${mediaType === "image" ? "bg-blue-600 text-white" : "bg-white border text-gray-600"
                        }`}
                >
                    <Image size={18} /> Image
                </button>
                <button
                    type="button"
                    onClick={() => setMediaType("video")}
                    className={`flex items-center justify-center gap-2 flex-1 py-2 rounded transition ${mediaType === "video" ? "bg-blue-600 text-white" : "bg-white border text-gray-600"
                        }`}
                >
                    <Video size={18} /> Video
                </button>
            </div>

            {/* Upload vs AI input */}
            {selectedMode === "upload" ? (
                <div className="mt-4">
                    <input
                        type="file"
                        accept={mediaType === "image" ? "image/*" : "video/*"}
                        id="adFileInput"
                        onChange={(e) => {
                            const file = e.target.files[0];
                            if (file) {
                                setUploadedFile(file);
                            }
                        }}
                        className="hidden"
                    />
                    <label
                        htmlFor="adFileInput"
                        className="cursor-pointer border-2 border-dashed rounded p-4 text-center bg-gray-50 hover:bg-gray-100 transition block"
                    >
                        <UploadCloud className="mx-auto mb-2" />
                        <p className="text-sm">{uploadedFile ? `Selected: ${uploadedFile.name}` : `Click to upload ${mediaType}`}</p>
                    </label>
                    {errors.adFile && <p className="text-red-500 text-sm mt-1">{errors.adFile.message}</p>}
                </div>
            ) : (
                <div className="mt-4 space-y-2">
                    <textarea
                        {...register("prompt", { required: "Prompt is required" })}
                        rows={3}
                        placeholder="Enter a prompt..."
                        className="w-full p-4 border rounded"
                    />
                    {errors.prompt && <p className="text-red-500 text-sm">{errors.prompt.message}</p>}

                    <button
                        type="button"
                        onClick={handleGenerateImage}
                        disabled={isGenerating}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition disabled:opacity-50"
                    >
                        {isGenerating ? "Generating..." : "Generate Image"}
                    </button>

                    {aiImageUrl && (
                        <div className="mt-2">
                            <p className="text-sm text-gray-500 mb-1">Generated Image:</p>
                            <img src={aiImageUrl} alt="Generated" className="w-full rounded border" />
                        </div>
                    )}
                </div>
            )}
        </>
    );
};

