import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import YearSelector from './YearSelector'; 
// TODO: REFACTOR SOME LOGICS TO BACKEND


const hardcoded_data = [
  { country: 'Afghanistan', year: "1990", total: 2.91, lat: 33.9391, lon: 67.7100 },
  { country: 'Afghanistan', year: "1991", total: 2.96, lat: 33.9391, lon: 67.7100 },
  { country: 'France', year: "1993", total: 2.67, lat: 46.2276, lon: 2.2137 },
  { country: 'Canada', year: "1990", total: 14.2, lat: 56.1304, lon: -106.3468 },
  { country: 'Canada', year: "1991", total: 14.0, lat: 56.1304, lon: -106.3468 },
  { country: 'Belgium', year: "1995", total: 2.67, lat: 50.5039, lon: 4.4699 },
];

// filter/sorter for the hardcoded data
const availableCountries = [...new Set(hardcoded_data.map(d => d.country))];
const availableYears = [...new Set(hardcoded_data.map(d => d.year))].sort();

/**
 * A function that serves to handle and create the emission leaflet table
 * @returns a leaflet-react component
 */
export default function MapEmission() {
// for the future

  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [emissionsData, setEmissionsData] = useState([]);

//   const fetchEmissionsData = async (country, year) => {
//     try {
//       const response = await fetch(`/api/emission?country=${encodeURIComponent(country)}&year=${year}`);
//       const data = await response.json();
//       setEmissionsData(data);
//     } catch (error) {
//       console.error('Error fetching emissions:', error);
//       setEmissionsData([]);
//     }
//   };

//   // handle searching for year
//    const handleYearChange = (year) => {
//     setSelectedYear(year);
//     if (selectedCountry && year) {
//       fetchEmissionsData(selectedCountry, year);
//     }
//   };

//   // handle searching for a country
//   const handleCountrySearch = (countryName) => {
//     if (!countryName.trim()) {
//       setSelectedCountry('');
//       setSelectedYear('');
//       setEmissionsData([]);
//       return;
//     }
//     setSelectedCountry(countryName);
//   };

// stimulate the fetching
useEffect(() => {
    setLoading(true);
    setError(null);

    // hardcoded for now
    try {
      
        const filtered = hardcoded_data.filter(entry => {
        const matchYear = selectedYear ? entry.year === selectedYear : true;
        const matchCountry = selectedCountry ? entry.country === selectedCountry : true;
        return matchYear && matchCountry;
        });

      setEmissionsData(filtered);

    // eslint-disable-next-line no-unused-vars
    } catch (error) {
        setError('Failed to load emissions data');
    } finally {
        setLoading(false);
    }
    
    }, [selectedCountry, selectedYear]);

    if (loading) {
        return <p>Loading emissions data...</p>
    }
    
    if (error){
        return <p>Error: {error}</p>
    }
    
    if (!emissionsData.length){
        return <p>No data found for this selection.</p>
    }

  return (
    <div>
      {/*  Year, Country Selection */}
        <div>
            {selectedYear && (
                <p>
                Showing {selectedCountry || 'all countries'} for year {selectedYear}
                </p>
            )}

            {/* current selection
            {selectedCountry && selectedYear && (
            <p style={{ marginTop: '10px' }}>
                {selectedCountry} in {selectedYear}
            </p>
            )} */}

        </div>

        {/* Error/loading msg */}
        <div>
            {loading && <p>Loading emissions data...</p>}
            {error && <p>Error: {error}</p>}
            {!loading && !error && emissionsData.length === 0 && <p>No data found for this selection.</p>}
        </div>


        {/* leaflet map */}
        <MapContainer
        center={[20, 0]}
        zoom={2} 
        style={{ height: '400px', width: '800px' }}
        >

        <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {emissionsData.map((entry, index) => (
          <Marker key={index} position={[entry.lat, entry.lon]}>
            <Popup>
              <strong>{entry.country}</strong>
              <br />
              Year: {entry.year}
              <br />
              Total Emissions: {entry.total}
            </Popup>
          </Marker>
        ))}
        
        </MapContainer>

        <div style={{ marginBottom: '10px' }}>
          <label>
            Search Country: 
            {/* <input
              type="text"
              placeholder="Enter country name..."
              onChange={(e) => handleCountrySearch(e.target.value)}
              style={{ marginLeft: '8px', padding: '8px', width: '200px' }}
            /> */}

            <select
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            >
                <option value="">All Countries</option>
                {availableCountries.map((country) => (
                <option key={country} value={country}>{country}</option>
                ))}

            </select>
          </label>

        </div>
        
        <YearSelector 
          selectedYear={selectedYear}
          onYearChange={setSelectedYear}
          availableYears={availableYears}
        />

    </div>
  );
}
