import { CategoryScale, Chart, LinearScale, LineElement, PointElement, Title, Legend, Tooltip} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useEffect, useState } from 'react';

Chart.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Legend, Tooltip);

function TrendChart({chosenAnimal}){
  const [trends, setTrends] = useState(null)

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(()=>{
  // Fetch from the trends route (this can be moved to another file)
    if (!chosenAnimal){
      setTrends(null);
      return;
    }

    setLoading(true);
    setError(null);
  
    fetch(`/api/trends/?species=${chosenAnimal.speciesName}&country=${chosenAnimal.country}`)
      .then(response => {
        if (!response.ok){
          throw Error(response);
        }
        return response.json()
      })
      .then(result=>{
        // Get all years, emissoins and wildlife into one json object
        const formattedResult = {
            years: result.map(row => row.year),
            emissions: result.map(row => Number(row.emission)),
            wildlife: result.map(row => Number(row.wildlife))
          };
        setTrends(formattedResult);
      })
      .catch(error => {
        setError(error.message)
      })
      .finally(() => 
        setLoading(false)
      );

    }
  , [chosenAnimal])

  if (trends == null || chosenAnimal == null) {
    return <p> No data found. Select an animal on the map to learn more!</p>
  }

  if (loading){
    return <p>Loading trend data...</p>
  }

  if (error){
    return <p>Error: {error}</p>;
  }
  
  // Format the values returned from trends properly
  const lineData = {
    labels: trends.years,

    datasets: [
      {
        label: 'Emission Totals',
        data: trends.emissions,
         borderColor: 'rgba(182, 143, 66, 1)',
         yAxisID: 'emissionsAxis'
      },
      {
        label: 'Wildlife Observations',
        data: trends.wildlife,
         borderColor: 'rgba(120, 192, 75, 1)',
         yAxisID: 'wildlifeAxis'
      }
    ]
  };

    const options = {
      showTooltips: true,
      responsive: true,
          plugins: {
            legend: {
              position: 'top',
            },
            title: {
              display: true,
              text:  `Trends for ${chosenAnimal.speciesName ?? null} - ${chosenAnimal.country ?? null}`,
              font: {
              size: 18,
              weight: 'bold',
              },
            }
          },
          // Add two axis so data is properly scaled
         scales: { 
            emissionsAxis: {
              type: 'linear',
              position: 'left',
              title: {
                display: true,
                text: 'Emission Totals',
                font: {
                size: 16,
                weight: 'bold',
                },
              },
              
              ticks: {
                beginAtZero: true,
              },
            },
            wildlifeAxis: {
              type: 'linear',
              position: 'right',
              title: {
                display: true,
                text: 'Wildlife Observations',
                font: {
                size: 16,
                weight: 'bold',
                },
              },
              ticks: {
                beginAtZero: true,
              },
              grid: {
                drawOnChartArea: false, 
              },
            },
          },
    }

  return (
    <div id="trend-chart">
      {loading && <p>Loading trend data...</p>}
      {error && <p>Error: {error}</p>}
      {!loading && !error && (!trends || trends.years.length === 0) && (
        <p>No data found.</p>
      )}

      {trends && trends.years.length > 0 && (
        <Line
          data={lineData}
          options={options}
        />
       )}
    </div>
  )
}

export default TrendChart