import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import axios from 'axios';
import { motion } from 'framer-motion';

// Fix for default marker icons in Leaflet with Vite
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

// Custom Bus Icon
const busIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/3448/3448339.png', // A free bus icon URL
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40],
});

const BusMap = ({ buses, routes, height = '400px' }) => {
  const [center, setCenter] = useState([40.7128, -74.0060]); // Default NY

  useEffect(() => {
    if (buses.length > 0 && buses[0].currentLocation.lat) {
      setCenter([buses[0].currentLocation.lat, buses[0].currentLocation.lng]);
    }
  }, [buses]);

  return (
    <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-700" style={{ height }}>
      <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" // Modern looking tile layer
        />
        
        {/* Draw Routes */}
        {routes.map((route, idx) => {
          const positions = route.coordinates.map(c => [c.lat, c.lng]);
          return (
            <Polyline 
              key={route._id || idx} 
              positions={positions} 
              color={idx % 2 === 0 ? "#3b82f6" : "#10b981"} 
              weight={4}
              opacity={0.7}
            />
          );
        })}

        {/* Draw Buses */}
        {buses.map((bus) => (
          bus.currentLocation.lat !== 0 && (
            <Marker 
              key={bus._id} 
              position={[bus.currentLocation.lat, bus.currentLocation.lng]}
              icon={busIcon}
            >
              <Popup className="rounded-lg">
                <div className="p-1">
                  <h3 className="font-bold text-slate-800">{bus.busNumber}</h3>
                  <p className="text-sm text-slate-600">Route: {bus.routeName}</p>
                  <p className="text-sm text-slate-600">Status: <span className="text-emerald-600 font-medium capitalize">{bus.status}</span></p>
                </div>
              </Popup>
            </Marker>
          )
        ))}
      </MapContainer>
    </div>
  );
};

export default BusMap;
