import { useSelector } from 'react-redux';
import { BookingInfo } from '../components/BookingInfo';
import {
  selectBookingData,
  selectScreenDetails,
} from '../store/slices/bookSlice';

export const BookingSuccess = () => {
  const bookingData = useSelector(selectBookingData);
  const screenDetails = useSelector(selectScreenDetails);

  const {
    screenName,
    location,
    date,
    startTime,
    endTime,
    price,
  } = screenDetails;

  const bookingId = bookingData?.bookingId || 'N/A';
  const adType = bookingData?.adType || 'Static Image Ad';
  const amount = bookingData?.amount || price || 'N/A';

  return (
    <div className="bg-blue-50 flex justify-center items-center px-4 pt-0 min-h-screen">
      <div className="w-full max-w-md">
        <BookingInfo
          screenName={screenName}
          location={location}
          adType={adType}
          date={date}
          startTime={startTime}
          endTime={endTime}
          bookingId={bookingId}
          amount={amount}
        />
      </div>
    </div>
  );
};
