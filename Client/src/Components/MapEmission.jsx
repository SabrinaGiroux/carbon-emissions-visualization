import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import YearSelector from './YearSelector'; 

export default function MapEmission() {
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [emissionsData, setEmissionsData] = useState([]);

  const fetchEmissionsData = async (country, year) => {
    try {
      const response = await fetch(`/api/emission?country=${encodeURIComponent(country)}&year=${year}`);
      const data = await response.json();
      setEmissionsData(data);
    } catch (error) {
      console.error('Error fetching emissions:', error);
      setEmissionsData([]);
    }
  };

  // handle searching for year
   const handleYearChange = (year) => {
    setSelectedYear(year);
    if (selectedCountry && year) {
      fetchEmissionsData(selectedCountry, year);
    }
  };

  // handle searching for a country
  const handleCountrySearch = (countryName) => {
    if (!countryName.trim()) {
      setSelectedCountry('');
      setSelectedYear('');
      setEmissionsData([]);
      return;
    }
    setSelectedCountry(countryName);
  };

  return (
    <div>
      {/* Search and Year Selection */}
      <div>
        
        <div style={{ marginBottom: '10px' }}>
          <label>
            Search Country: 
            <input
              type="text"
              placeholder="Enter country name..."
              onChange={(e) => handleCountrySearch(e.target.value)}
              style={{ marginLeft: '8px', padding: '8px', width: '200px' }}
            />
          </label>

        </div>
        
        <YearSelector 
          country={selectedCountry}
          selectedYear={selectedYear}
          onYearChange={handleYearChange}
        />

        {/* current selection */}
        {selectedCountry && selectedYear && (
          <p style={{ marginTop: '10px' }}>
            {selectedCountry} in {selectedYear}
          </p>
        )}
    </div>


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
    </div>
  );
}
