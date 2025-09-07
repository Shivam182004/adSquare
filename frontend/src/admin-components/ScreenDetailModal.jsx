import { Dialog } from '@headlessui/react';

const ScreenDetailModal = ({ isOpen, onClose, screen }) => {
    if (!screen) return null;

    const { screen_size, screen_type, screen_resolution, supported_format, daily_traffic, slots } = screen;

    return (
        <Dialog as="div" className="relative z-50" open={isOpen} onClose={onClose}>
            <div className="fixed inset-0 bg-black/60" />
            <div className="fixed inset-0 flex items-center justify-center p-4">
                <Dialog.Panel className="bg-gray-900 rounded-xl shadow-xl p-6 w-full max-w-md text-white overflow-y-auto max-h-[90vh]">
                    <Dialog.Title className="text-xl font-bold mb-4">Screen Specifications</Dialog.Title>

                    <div className="bg-gray-800 p-4 rounded-lg space-y-2 mb-6">
                        <div className="flex justify-between">
                            <span className="text-gray-400 text-sm">Size</span>
                            <span className="text-sm">{screen_size}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400 text-sm">Type</span>
                            <span className="text-sm">{screen_type}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400 text-sm">Resolution</span>
                            <span className="text-sm">{screen_resolution}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400 text-sm">Supported Formats</span>
                            <span className="text-sm">{supported_format}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400 text-sm">Daily Traffic</span>
                            <span className="text-sm">{daily_traffic}</span>
                        </div>
                    </div>

                        <h3 className="font-bold mb-3">Available Time Slots</h3>
                    <div className="bg-gray-800 p-4 rounded-lg">
                        {[...screen.slots] // create a shallow copy to avoid mutating the original
                            .sort((a, b) => a.startTime.localeCompare(b.startTime)) // sort by start time
                            .length > 0 ? (
                            screen.slots.map(slot => (
                                <div key={slot.slotId} className="flex justify-between items-center py-2 border-b border-gray-700 last:border-0">
                                    <div className=''>
                                        <span>Time : {slot.startTime} - {slot.endTime}</span>
                                        <p className="text-xs text-gray-400">Date : {slot.date}</p>
                                    </div>
                                    <p className="text-base font-semibold text-green-300">₹{slot.price}</p>
                                </div>
                            ))
                        ) : (
                            <p className="text-sm text-gray-400">No slots available.</p>
                        )}

                    </div>

                    <div className="mt-6 text-right">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 rounded bg-gray-700 hover:bg-gray-600 text-white text-sm"
                        >
                            Close
                        </button>
                    </div>
                </Dialog.Panel>
            </div>
        </Dialog>
    );
};

export default ScreenDetailModal;
