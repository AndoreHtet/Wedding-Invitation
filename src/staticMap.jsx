import React from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Vite doesn't automatically resolve Leaflet's default marker image paths,
// so without this the pin icon is invisible. This re-points Leaflet at the
// bundled image URLs instead.
const markerPin = L.icon({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
});

function StaticMap() {
    const position = [16.90599714398594, 96.09793970758906];

    return (
        <div className="w-full h-[280px] md:h-[350px] rounded-2xl overflow-hidden shadow-md border border-sage-300/50">
            <MapContainer
                center={position}
                zoom={16}
                scrollWheelZoom={false}
                style={{ height: "100%", width: "100%" }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={position} icon={markerPin}>
                    <Popup>Welcome to Win Myanmar</Popup>
                </Marker>
            </MapContainer>
        </div>
    );
}

export default StaticMap;
