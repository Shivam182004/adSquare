import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Circle, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { getBillboards } from "../services/billBoardService";

const BillboardDetailsWithMap = () => {
    const [billboards, setBillboards] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem("token");
                if (!token) throw new Error("No token found");

                const data = await getBillboards(token);
                const billboardList = data.response?.data || [];

                // Filter only billboards with valid coordinates
                const validBillboards = billboardList.filter(
                    (b) => !isNaN(parseFloat(b.latitude)) && !isNaN(parseFloat(b.longitude))
                );

                setBillboards(validBillboards);
            } catch (err) {
                setError(err.message);
                console.error("Error fetching billboards:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">All Billboard Locations</h1>

            {loading && <p>Loading map data...</p>}
            {error && <p className="text-red-500">Error: {error}</p>}

            {!loading && !error && (
                <MapContainer
                    center={[22.7281, 75.8795]}
                    zoom={13}
                    scrollWheelZoom={true}
                    style={{ height: "500px", width: "100%", borderRadius: "10px" }}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    {billboards.map((board) => {
                        const lat = parseFloat(board.latitude);
                        const lng = parseFloat(board.longitude);

                        return (
                            <Circle
                                key={board.screenId || board.id}
                                center={[lat, lng]}
                                pathOptions={{ color: "red", fillColor: "#f03", fillOpacity: 0.5 }}
                                radius={500}
                            >
                                <Popup>
                                    <strong>{board.name || "Billboard"}</strong>
                                    <br />
                                    Location: {board.location_name || "Unknown"}
                                    <br />
                                    Traffic: {board.daily_traffic || "N/A"}
                                    {board.photoUrl && (
                                        <>
                                            <br />
                                            <img
                                                src={board.photoUrl}
                                                alt={board.name}
                                                width="200"
                                                style={{ borderRadius: "6px", marginTop: "5px" }}
                                            />
                                        </>
                                    )}
                                </Popup>
                            </Circle>
                        );
                    })}
                </MapContainer>
            )}
        </div>
    );
};

export default BillboardDetailsWithMap;


// import React, { useEffect, useState, useRef } from "react";
// import { MapContainer, TileLayer, Circle, Popup, useMap } from "react-leaflet";
// import "leaflet/dist/leaflet.css";
// import { getBillboards } from "../services/billBoardService";

// const FitMapToBounds = ({ locations }) => {
//     const map = useMap();

//     useEffect(() => {
//         if (locations.length > 0) {
//             const bounds = locations.map((loc) => [loc.latitude, loc.longitude]);
//             map.fitBounds(bounds, { padding: [50, 50] });
//         }
//     }, [locations, map]);

//     return null;
// };

// const BillboardDetailsWithMap = () => {
//     const [billboards, setBillboards] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);

//     useEffect(() => {
//         const fetchData = async () => {
//             try {
//                 const token = localStorage.getItem("token");
//                 if (!token) throw new Error("No token found");

//                 const data = await getBillboards(token);
//                 const billboardList = data.response?.data || [];

//                 const formatToDecimal = (coord) => {
//                     if (!coord) return null;
//                     const coordStr = coord.toString().trim();

//                     // Already decimal
//                     if (coordStr.includes(".")) return parseFloat(coordStr);

//                     // Insert decimal after first 2 digits
//                     if (coordStr.length > 2) {
//                         const fixed = coordStr.slice(0, 2) + "." + coordStr.slice(2);
//                         const val = parseFloat(fixed);
//                         return isNaN(val) ? null : val;
//                     }

//                     return null;
//                 };

//                 const validBillboards = billboardList
//                     .map((b) => {
//                         const lat = formatToDecimal(b.latitude);
//                         const lng = formatToDecimal(b.longitude);

//                         if (lat !== null && lng !== null) {
//                             return {
//                                 ...b,
//                                 latitude: lat,
//                                 longitude: lng,
//                             };
//                         }
//                         return null;
//                     })
//                     .filter(Boolean);

//                 setBillboards(validBillboards);
//             } catch (err) {
//                 setError(err.message);
//                 console.error("Error fetching billboards:", err);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchData();
//     }, []);

//     return (
//         <div className="p-6">
//             <h1 className="text-2xl font-bold mb-4">All Billboard Locations</h1>

//             {loading && <p>Loading map data...</p>}
//             {error && <p className="text-red-500">Error: {error}</p>}

//             {!loading && !error && billboards.length > 0 && (
//                 <MapContainer
//                     center={[22.7281, 75.8795]} // Default center before fitBounds kicks in
//                     zoom={13}
//                     scrollWheelZoom={true}
//                     style={{ height: "500px", width: "100%", borderRadius: "10px" }}
//                 >
//                     <TileLayer
//                         attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
//                         url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//                     />

//                     <FitMapToBounds locations={billboards} />

//                     {billboards.map((board) => (
//                         <Circle
//                             key={board.screenId || board.id}
//                             center={[board.latitude, board.longitude]}
//                             pathOptions={{ color: "red", fillColor: "#f03", fillOpacity: 0.5 }}
//                             radius={500}
//                         >
//                             <Popup>
//                                 <strong>{board.name || "Billboard"}</strong>
//                                 <br />
//                                 Location: {board.location_name || "Unknown"}
//                                 <br />
//                                 Traffic: {board.daily_traffic || "N/A"}
//                                 {board.photoUrl && (
//                                     <>
//                                         <br />
//                                         <img
//                                             src={board.photoUrl}
//                                             alt={board.name}
//                                             width="200"
//                                             style={{ borderRadius: "6px", marginTop: "5px" }}
//                                         />
//                                     </>
//                                 )}
//                             </Popup>
//                         </Circle>
//                     ))}
//                 </MapContainer>
//             )}
//         </div>
//     );
// };

// export default BillboardDetailsWithMap;
