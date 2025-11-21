import React, { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
const CountryEmissionAnimalChart = lazy(() => import('./CountryEmissionAnimalChart.jsx'))
import markerImg from '../source/location.png';
import Loading from './Loading.jsx';

/**
 * A function that serves to handle and create the emission leaflet table
 * @returns a leaflet-react component
 */
export default function MapEmission() {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [countries, setCountries] = useState([]);
  const [countryInfo, setCountryInfo] = useState({});

  const [mapLoading, setMapLoading] = useState(false);
  const [countryLoading, setCountryLoading] = useState(false);
  const [error, setError] = useState(null);

  // memoize to stop rerender everytime
   const customIcon = useMemo(() => L.icon({
    iconUrl: markerImg,
    iconSize: [35, 35],
    iconAnchor: [15, 35],
    popupAnchor: [0, -30],
  }), []);



  // fetch info for a singular country
  const fetchCountryInfo = (country) =>{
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
    };


  // create markers
  const markers = useMemo(() => countries.map(entry => (
    <Marker
      key={entry.code}
      icon={customIcon}
      position={[Number(entry.lat), Number(entry.lng)]}
      eventHandlers={{
        click: () => fetchCountryInfo(entry),
        mouseover: (e) => e.target.openPopup(),
      }}
    >
      <Popup>
        <strong>{entry.country}</strong>
        <br />
        <small>Code: {entry.code}</small>
      </Popup>
    </Marker>
  )), [countries, customIcon]);
  

  useEffect(() => {
    setMapLoading(true);
    setError(null);

    // get all country to create marker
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
  }, []);

  // only load first time
  if (mapLoading  && countries.length === 0) {
    return <p>Loading emissions data...</p>;
  }
  
    if (error){
      return<p>Error: {error}</p>;
  }

  if (!countries.length){
      return <p>No data found for this selection.</p>
  }

  return (
    <div>
      <Suspense fallback={<Loading/>}>
        <MapContainer
        center={[20, 0]}
        zoom={2} 
        style={{ 
          height: '400px', 
          width: '100%',
          borderRadius: '1rem',
          boxShadow: '10px 10px 30px rgba(0, 0, 0, 0.5)'
        }}
        >

          <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {markers}

        </MapContainer> 
      </Suspense>
      {/* leaflet map */}
      

      {countryLoading && (
        <div>
          <p>Loading country data...</p>
        </div>
      )}

      {/* Selected Country Info and graph */}
      {selectedCountry && countryInfo && !countryLoading &&(
        <div style={{ marginTop: '20px' }}>
          <h3>Selected Country: {selectedCountry.country}</h3>
          <Suspense fallback={<Loading/>}>
            <CountryEmissionAnimalChart selectedCountry={selectedCountry} />
          </Suspense>
          {/* <CountryEmissionAnimalChart selectedCountry={selectedCountry} /> */}
        </div>
      )}
    </div>
  );
}