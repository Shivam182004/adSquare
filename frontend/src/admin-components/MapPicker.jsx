// MapPicker.jsx
import React, { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import L from "leaflet";
import axios from "axios";

// Fix for broken Leaflet icons in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function Recenter({ center }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center);
  }, [center, map]);
  return null;
}

const MapPicker = ({ locationName, latitude, longitude, onChange }) => {
  const [position, setPosition] = useState([latitude, longitude]);

  useEffect(() => {
    if (!locationName) return;

    const fetchCoords = async () => {
      try {
        const res = await axios.get(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            locationName
          )}`
        );
        if (res.data.length > 0) {
          const { lat, lon } = res.data[0];
          const newPos = [parseFloat(lat), parseFloat(lon)];
          setPosition(newPos);
          onChange({ lat: lat, lng: lon });
        }
      } catch (err) {
        console.error("Geocoding error:", err);
      }
    };

    fetchCoords();
  }, [locationName, onChange]);

  const handleDrag = (e) => {
    const { lat, lng } = e.target.getLatLng();
    setPosition([lat, lng]);
    onChange({ lat, lng });
  };

  return (
    <div className="h-64 w-full rounded overflow-hidden border mt-4">
      <MapContainer center={position} zoom={13} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        <Marker position={position} draggable={true} eventHandlers={{ dragend: handleDrag }} />
        <Recenter center={position} />
      </MapContainer>
    </div>
  );
};

export default MapPicker;
