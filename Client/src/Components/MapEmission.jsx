import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
// TODO: REFACTOR SOME LOGICS TO BACKEND


/**
 * A function that serves to handle and create the emission leaflet table
 * @returns a leaflet-react component
 */
export default function MapEmission() {
  const [selectedCountry, setSelectedCountry] = useState('');
  const [countries, setCountries] = useState([]);
  const [countryInfo, setCountryInfo] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // get all countries (to create marker)
  function fetchCountries() {
    setLoading(true);
    setError(null);

    fetch('/api/emission/countries')
      .then(res => {
        if (!res.ok) throw new Error('Could not load countries');
        return res.json();
      })
      .then(data => {
        setCountries(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }

  // fetch info for a singular country
  function fetchCountryInfo(countryCode) {
    setLoading(true);
    setError(null);

    fetch(`/api/emission/${countryCode}`)
      .then(res => {
        if (!res.ok) {
          throw new Error('Could not load country data');
        }
        return res.json();
      })
      .then(data => {
        setCountryInfo(data);
        setSelectedCountry(countryCode);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }

  useEffect(() => {
    fetchCountries();
  }, []);


  if (loading) {
      return <p>Loading emissions data...</p>
  }
  
  if (error){
      return(
        <div>
          <p>Error: {error}</p>
          <button onClick={fetchCountries}>Retry</button>
        </div>
      );
  }

  if (!countries.length){
      return <p>No data found for this selection.</p>
  }

  return (
    <div>
        {/* leaflet map */}
        <MapContainer
        center={[20, 0]}
        zoom={2} 
        style={{ height: '400px'}}
        >

        <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {countries.map((entry) => (
          <Marker key={entry.code} 
                  position={[Number(entry.lat), Number(entry.lng)]}
                  eventHandlers={{
                    click: () => fetchCountryInfo(entry.code)
                  }}
          >

            <Popup>
              <strong>{entry.country}</strong>
              <br />
              GRAPH HERE (TBA)
            </Popup>
          </Marker>
        ))}
        </MapContainer> 


      {/* Selected Country Info || GRAPH TBA */}
      {selectedCountry && countryInfo && (
        <div style={{ marginTop: '20px' }}>
          <h3>Selected Country: {selectedCountry}</h3>
          <p>Data entries available: {countryInfo.length}</p>
        </div>
      )}
    </div>
  );
}
