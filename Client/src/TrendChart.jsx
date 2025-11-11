import { CategoryScale, Chart, LinearScale, LineElement, PointElement, Title} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useEffect, useState } from 'react';

Chart.register(CategoryScale, LinearScale, PointElement, LineElement, Title);

function TrendChart({chosenCountry}){
  const [trends, setTrends] = useState(null)

  useEffect(()=>{
  // Fetch from the trends route (this can be moved to another file)
    fetch(`/api/trends?country=${chosenCountry}`)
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
  }, [chosenCountry])

  if (trends == null) {
    return <p> No data found. Select a country on the map to learn more!</p>
  }
  
  // Format the values returned from trends properly
  const lineData = {
    labels: trends.years,

    datasets: [
      {
        label: 'Emission Totals',
        data: trends.emissions,
         borderColor: 'rgba(180, 181, 177, 1)'
      },
      {
        label: 'Wildlife Observations',
        data: trends.wildlife,
         borderColor: 'rgba(120, 192, 75, 1)'
      }
    ]
  };

  return (
    <Line
      data={lineData}
    />
  )
}

export default TrendChart