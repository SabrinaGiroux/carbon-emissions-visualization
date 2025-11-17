import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
// TODO: REFACTOR SOME LOGICS TO BACKEND


/**
 * A function that serves to handle and create the emission leaflet table
 * @returns a leaflet-react component
 */
export default function MapEmission() {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [countries, setCountries] = useState([]);
  const [countryInfo, setCountryInfo] = useState(null);

  const [mapLoading, setMapLoading] = useState(false);
  const [countryLoading, setCountryLoading] = useState(false);
  const [error, setError] = useState(null);

  // get all countries (to create marker)
  function fetchCountries() {
    setMapLoading(true);
    setError(null);

    fetch('/api/emission/countries')
      .then(res => {
        if (!res.ok) throw new Error('Could not load countries');
        return res.json();
      })
      .then(data => {
        setCountries(data);
        setMapLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setMapLoading(false);
      });
  }

  // fetch info for a singular country
  function fetchCountryInfo(country) {
    setCountryLoading(true);
    setError(null);

    fetch(`/api/emission/${country.code}`)
      .then(res => {
        if (!res.ok) {
          throw new Error('Could not load country data');
        }
        return res.json();
      })
      .then(data => {
        setCountryInfo(data);
        setSelectedCountry(country);
        setCountryLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setCountryLoading(false);
      });
  }

  useEffect(() => {
    fetchCountries();
  }, []);

  // only load first time
  if (mapLoading  && countries.length === 0) {
    return <p>Loading emissions data...</p>;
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
                    click: () => fetchCountryInfo(entry)                  
                  }}
          >

            <Popup>
              <div>
                <strong>{entry.country}</strong>
                <br />
                <small>Code: {entry.code}</small>
                <br />
                GRAPH HERE (TBA)
                <br />
                <button
                  onClick={() => fetchCountryInfo(entry)}
                  disabled={countryLoading}
                >
                  {countryLoading ? 'Loading...' : 'View Data'}
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer> 

      {countryLoading && (
        <div>
          <p>Loading country data...</p>
        </div>
      )}


      {/* Selected Country Info || GRAPH TBA */}
      {selectedCountry && countryInfo && !countryLoading &&(
        <div style={{ marginTop: '20px' }}>
          <h3>Selected Country: {selectedCountry.country}</h3>
          <button
              onClick={() => {
                setSelectedCountry(null);
                setCountryInfo(null);
              }}
              >
              X
          </button>
          <p>Data entries available: {countryInfo.length}</p>
        </div>
      )}
    </div>
  );
}
