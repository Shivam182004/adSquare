import { useEffect, useState } from 'react';

interface AdData {
  order: number;
  bookingId: string;
  adImageUrl: string;
  adDetails: string;
  adDuration: number;
  isVacant: boolean;
}

const ScreenPage = () => {
  const [currentAd, setCurrentAd] = useState<AdData | null>(null);

  useEffect(() => {
    const eventSource = new EventSource('http://localhost:5001/api/v1/ad-schedule/sse/adCycle');

    eventSource.onmessage = (event) => {
      try {
        const data: AdData = JSON.parse(event.data);
        setCurrentAd(data);
      } catch (error) {
        console.error('Error parsing SSE data:', error);
      }
    };

    eventSource.onerror = (error) => {
      console.error('SSE error:', error);
      eventSource.close();
    };

    return () => {
      eventSource.close();
    };
  }, []);

  if (!currentAd) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <p>Loading advertisement...</p>
      </div>
    );
  }

  return (
    <div className="h-screen w-full flex items-center justify-center bg-black">
      <img 
        src={currentAd.adImageUrl} 
        alt="Advertisement" 
        className="max-h-full max-w-full object-contain"
      />
    </div>
  );
};

export default ScreenPage;