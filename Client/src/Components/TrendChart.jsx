import { CategoryScale, Chart, LinearScale, LineElement, PointElement, Title, Legend, Tooltip} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useEffect, useState } from 'react';

Chart.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Legend, Tooltip);

function TrendChart({chosenAnimal}){
  const [trends, setTrends] = useState(null)

  useEffect(()=>{
  // Fetch from the trends route (this can be moved to another file)
    if (chosenAnimal !== null) {
    fetch(`/api/trends/${chosenAnimal}`)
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
        console.error(error)
      })
    }
  }, [chosenAnimal])

  if (trends == null) {
    return <p> No data found. Select an animal on the map to learn more!</p>
  }
  
  // Format the values returned from trends properly
  const lineData = {
    labels: trends.years,

    datasets: [
      {
        label: 'Emission Totals',
        data: trends.emissions,
         borderColor: 'rgba(182, 143, 66, 1)'
      },
      {
        label: 'Wildlife Observations',
        data: trends.wildlife,
         borderColor: 'rgba(120, 192, 75, 1)'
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
              text:  `Trends for ${chosenAnimal}`,
              font: {
              size: 18,
              weight: 'bold',
              },
            }
          }
    }

  return (
    <>
    <Line
      data={lineData}
      options={options}
    />
     </>
  )
}

export default TrendChart