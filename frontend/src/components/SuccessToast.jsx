import { CheckCircle2 } from 'lucide-react';

export const SuccessToast = ({ message }) => (
  <div className="flex items-center gap-3 p-4 mt-3 bg-green-100 rounded-full shadow-lg w-full max-w-sm sm:max-w-md md:max-w-lg transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-xl">
    <div className="rounded-full bg-green-500 p-1.5 flex items-center justify-center">
      <CheckCircle2 size={18} stroke="white" />
    </div>
    <div className="min-w-0 overflow-hidden">
      <p className="text-sm font-medium text-green-800 truncate whitespace-nowrap">{message}</p>
    </div>
  </div>
);
