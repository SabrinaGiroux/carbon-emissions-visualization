// a jsx for the chart in the emission map
// used trendschart.jsx as template 

import { CategoryScale, Chart, LinearScale, LineElement, PointElement, Title, Legend, Tooltip } from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useEffect, useState, useMemo  } from 'react';

Chart.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Legend, Tooltip);

/**
 * Create a chart merging the datas for the tables endangered_animals and
 * emissions based on the selected country
 * @param {*} selectedCountry 
 * @returns a react component
 */
function CountryEmissionAnimalChart({ selectedCountry }) {
  const [chartData, setChartData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!selectedCountry) {
      setChartData(null);
      return;
    }

    setError(null);

    // fetch the data about counrty
    fetch(`/api/charts/matching_data/${selectedCountry.country}`)
      .then(res => {
        if (!res.ok) throw new Error('Could not fetch chart data');
        return res.json();
      })
      .then(data => {
        if (!data || data.length === 0) {
          setChartData(null);
          return;
        }

        setChartData(data);
      })
      .catch(err => setError(err.message))

  }, [selectedCountry]);

  // prepare the data for the chart
  // use memo to only rerender once chartData changes
  const memoChart = useMemo(() => {
    if (!chartData || chartData.length === 0) {
      return null;
    }
    // copy chartData and sort by ascending
    const sortedData = [...chartData].sort((a, b) => a.year - b.year);

    return {
      labels: sortedData.map(d => d.year),
      datasets: [
        {
          label: 'Emissions (rounded up and in thousands)',
          data: sortedData.map(d => Number(d.emissions)),
          borderColor: 'rgba(182, 143, 66, 1)',
        },
        {
          label: 'Endangered Animals Found in Country',
          data: sortedData.map(d => Number(d.endangeredRecordCount)),
          borderColor: 'rgba(120, 192, 75, 1)',
        },
      ],
    };
  }, [chartData]);

  // options is to configure the chart (appeareances, etc)
  const options = useMemo(() => ({
    responsive: true,
    plugins: {
      legend: { 
        position: 'top',
        title: {
            display: true,
            text: 'Note: When animal = 0, it means no records were made for that year/country',
          }},
      title: { display: true, 
               text: `Emissions vs Endangered Animals per Year - ${selectedCountry?.country || ''}`,
               font: {
                size: 14,
                weight: 'bold'
               }
             },

    },
    scales: {
      y: { beginAtZero: true },
      x: { title: { display: true, text: 'Year' } },
    },
  }), [selectedCountry?.country]);

  //render
  return (
    <div>
      {!selectedCountry && <p>Select a country to see the chart.</p>}
      {error && <p>Error: {error}</p>}
      {!error && (!memoChart  || memoChart .labels.length === 0) && (
        <p>Loading...</p>
      )}
      {memoChart  && memoChart .labels.length > 0 && (
        <Line data={memoChart} options={options} />
      )}
    </div>
  );
}

export default CountryEmissionAnimalChart;
