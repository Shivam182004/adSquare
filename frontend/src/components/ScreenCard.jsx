import { Link } from 'react-router-dom';

export const ScreenCard = ({ id, title, location, traffic, price, image }) =>{
  return (
    <Link to={`/screen/${id}`}>
      <div className="bg-white rounded-2xl p-5 shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition">
        <img src={image} alt={title} className="w-full h-48 object-cover" />
        <div className="p-4">
          <h4 className="font-semibold text-lg">{title}</h4> 
          <p className="text-sm text-gray-500">{location}</p>
          <p className="text-sm text-gray-500">{traffic} daily traffic</p>
          <div className="flex justify-between items-center mt-2 border-t-2 pt-2">
            <span className="text-blue-600 font-semibold">From ${price}/hr</span>
            <span className="text-blue-500 text-sm hover:underline">Check Availability</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
