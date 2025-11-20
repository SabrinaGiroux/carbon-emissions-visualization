// a jsx for the chart in the emission map
// used trendschart.jsx as template 

import { CategoryScale, Chart, LinearScale, LineElement, PointElement, Title, Legend, Tooltip } from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useEffect, useState } from 'react';

Chart.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Legend, Tooltip);

function CountryEmissionAnimalChart({ selectedCountry }) {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!selectedCountry) {
      setChartData(null);
      return;
    }

    setLoading(true);
    setError(null);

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

        data.sort((a, b) => a.year - b.year);

        setChartData({
          labels: data.map(d => d.year),

          datasets: [
            {
              label: 'Emissions (rounded up and in thousands)',
              data: data.map(d => Number(d.emissions)),
              borderColor: 'rgba(182, 143, 66, 1)'
            },
            {
              label: 'Endangered Animals Found in Country',
              data: data.map(d => Number(d.endangeredRecordCount)),
              borderColor: 'rgba(120, 192, 75, 1)'
            }
          ]
        });
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));

  }, [selectedCountry]);

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, 
               text: `Emissions vs Endangered Animals per Year - ${selectedCountry?.country || ''}`
             }
    },
    
    scales: {
      y: { beginAtZero: true },
      x: { title: { display: true, 
                    text: 'Year' } 
            }
    }
  };

  return (
    <div>
      {!selectedCountry && <p>Select a country to see the chart.</p>}
      {loading && <p>Loading chart data...</p>}
      {error && <p>Error: {error}</p>}
      {!loading && !error && (!chartData || chartData.labels.length === 0) && (
        <p>No data available for {selectedCountry?.country}</p>
      )}
      {chartData && chartData.labels.length > 0 && (
        <Line data={chartData} 
              options={options} 
        />
      )}
    </div>
  );
}

export default CountryEmissionAnimalChart;
