import { useLocation } from 'react-router-dom';
import { UploadCloud, Sparkles, Image, Video } from 'lucide-react';
import { useRef, useState } from 'react';
import { bookSlotWithAd } from '../services/billBoardService';


export default function UploadAd() {
    const [selectedMode, setSelectedMode] = useState('upload');
    const [mediaType, setMediaType] = useState('image');
    const [prompt, setPrompt] = useState('');

    const fileInputRef = useRef(null);
    const [uploadedFile, setUploadedFile] = useState(null);

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setUploadedFile(file);
        }
    };

    const { state } = useLocation();
    const { slot, campaignName, screenId } = state || {};

    if (!slot) return <p className="text-center mt-20 text-red-500">No slot selected.</p>;

    const handleSubmit = async () => {
        if ((selectedMode === 'upload' && !uploadedFile) || (selectedMode === 'ai' && !prompt.trim())) return;

        const token = localStorage.getItem('token');
        if (!token) {
            console.error('No token found');
            alert('Please log in to continue.');
            return;
        }

        try {
            const data = await bookSlotWithAd({
                token,
                campaignName,
                screenId,
                slotId: slot.slotId,
                adImage: uploadedFile,
            });

            console.log('Ad successfully submitted!', data);
            alert('Ad submitted successfully!');
            // Optionally redirect or clear form state here
        } catch (error) {
            if (error.response) {
                console.error('API Error:', error.response);
                alert(`Error ${error.response.status}: ${error.response.data.message || 'Something went wrong.'}`);
            } else if (error.request) {
                console.error('Network error:', error.request);
                alert('No response from server. Please try again.');
            } else {
                console.error('Error setting up request:', error.message);
                alert('An unexpected error occurred.');
            }
        }
    };

    return (
        <div className="">
            <div className="w-full max-w-md space-y-6 bg-white rounded-lg p-6 mt-14">
                <h2 className="text-2xl font-semibold text-gray-800">Create Your Ad</h2>
                <div className="flex border rounded-md font-semibold text-lg overflow-hidden gap-2 border-2 p-1 bg-gray-100">
                    <button
                        onClick={() => setSelectedMode('upload')}
                        className={`flex-1 p-3 gap-2 flex flex-row justify-center items-center transition duration-200 rounded-md ${selectedMode === 'upload'
                            ? 'bg-white text-blue-600 font-semibold shadow'
                            : 'text-gray-600 hover:text-blue-600'
                            }`}
                    >
                        <UploadCloud size={20} />
                        Upload
                    </button>
                    <button
                        onClick={() => setSelectedMode('ai')}
                        className={`flex-1 py-3 gap-2 flex flex-row justify-center items-center transition duration-200 rounded-md ${selectedMode === 'ai'
                            ? 'bg-white text-blue-600 font-semibold shadow'
                            : 'text-gray-600 hover:text-blue-600'
                            }`}
                    >
                        <Sparkles size={20} />
                        AI Generator
                    </button>
                </div>

                <div className="flex rounded-md overflow-hidden font-semibold text-base gap-2 shadow-sm ">
                    <button
                        onClick={() => setMediaType('image')}
                        className={`flex-1 py-3 border border-gray-400 rounded-md flex items-center justify-center gap-2 transition duration-200 ${mediaType === 'image'
                            ? 'bg-blue-600 text-white'
                            : 'bg-white text-gray-600 hover:text-blue-600'
                            }`}
                    >
                        <Image size={20} />
                        Image
                    </button>

                    <button
                        onClick={() => setMediaType('video')}
                        className={`flex-1 py-3 border border-gray-400 rounded-md flex items-center justify-center gap-2 transition duration-200 ${mediaType === 'video'
                            ? 'bg-blue-600 text-white'
                            : 'bg-white text-gray-600 hover:text-blue-600'
                            }`}
                    >
                        <Video size={20} />
                        Video
                    </button>
                </div>

                {selectedMode === 'upload' ? (
                    <>
                        <input
                            type="file"
                            ref={fileInputRef}
                            accept={mediaType === 'image' ? 'image/*' : 'video/*'}
                            className="hidden"
                            onChange={handleFileChange}
                        />

                        <div
                            onClick={handleUploadClick}
                            className="border-2 border-dashed px-2 font-semibold text-lg border-gray-300 rounded-lg p-8 text-center bg-gray-50 cursor-pointer hover:bg-gray-100 overflow-hidden"
                        >
                            <UploadCloud className="mx-auto text-gray-400 w-8 h-8 mb-2" />
                            {uploadedFile ? (
                                <div className="text-gray-700">
                                    <p className="truncate max-w-full text-center break-all text-sm">
                                        Selected: {uploadedFile.name}
                                    </p>
                                    <p className="text-xs text-gray-500 mt-1">Click to change file</p>
                                </div>
                            ) : mediaType === 'image' ? (
                                <>
                                    <p className="mt-2 text-gray-700">Tap to upload an image</p>
                                    <p className="text-sm text-gray-500">JPG, PNG or GIF, max 5MB</p>
                                </>
                            ) : (
                                <>
                                    <p className="mt-2 text-gray-700">Tap to upload a video</p>
                                    <p className="text-sm text-gray-500">MP4, MOV or AVI, max 20MB</p>
                                </>
                            )}
                        </div>
                    </>
                ) : (
                    <div className="space-y-4">
                        <textarea
                            placeholder="Enter a prompt to generate your ad..."
                            className="w-full p-4 border border-gray-300 rounded-md text-gray-800 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                            rows={4}
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                        />
                        <button
                            disabled={!prompt.trim()}
                            className={`w-full py-3 font-semibold rounded-md transition ${prompt.trim()
                                ? 'bg-blue-600 text-white hover:bg-blue-700'
                                : 'bg-blue-300 text-white opacity-50 cursor-not-allowed'
                                }`}
                        >
                            Generate Ad
                        </button>
                    </div>
                )}

                <button
                    onClick={handleSubmit}
                    disabled={
                        (selectedMode === 'upload' && !uploadedFile) ||
                        (selectedMode === 'ai' && !prompt.trim())
                    }
                    className={`w-full py-3 font-semibold rounded-md transition ${(selectedMode === 'upload' && uploadedFile) ||
                        (selectedMode === 'ai' && prompt.trim())
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-blue-300 text-white opacity-50 cursor-not-allowed'
                        }`}
                >
                    Use This Ad
                </button>
            </div>
        </div>
    );
}
