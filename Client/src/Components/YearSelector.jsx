// for selecting the years
// TODO: refactor logic to backend, for now keep it
import React, { useState, useEffect } from 'react';

export default function YearSelector({ onYearChange, selectedYear, availableYears }) {
//   const [availableYears, setAvailableYears] = useState([]);

  // Fetch available years for country 
//   useEffect(() => {
//     if (!country) {
//       setAvailableYears([]);
//       return;
//     }

//     const fetchYears = async () => {
//       try {
//         const response = await fetch(`/api/emission/${encodeURIComponent(country)}/years`);
//         const years = await response.json();
//         setAvailableYears(years);
        
//         // select recent year as defeault
//         if (years.length > 0 && !selectedYear) {
//           onYearChange(years[years.length - 1]);
//         }

//       } catch (error) {
//         setAvailableYears([]);
//       }
//     };

//     fetchYears();
//   }, [country, onYearChange, selectedYear]);

//   if (!country || availableYears.length === 0) {
//     return null;
//   }

  return (
    <div className="year-selector-emission">
      <label>
        Select Year: 
        <select 
          value={selectedYear} 
          onChange={(e) => onYearChange(e.target.value)}
        >
          <option value="">All years</option>
          {availableYears.map(year => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
      </label>
    </div>
  );
}