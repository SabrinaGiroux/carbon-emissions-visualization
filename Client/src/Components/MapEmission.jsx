import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function MapEmission() {
  return (
    <MapContainer
     center={[20, 0]}
     zoom={2} 
     style={{ height: '400px', width: '800px' }}
    >

        <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
      
    </MapContainer>
  );
}
