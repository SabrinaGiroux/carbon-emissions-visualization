import { CategoryScale, Chart, LinearScale, LineElement, PointElement, Title} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useEffect, useState } from 'react';

Chart.register(CategoryScale, LinearScale, PointElement, LineElement, Title);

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

  return (
    <>
    <h2> Trends for {chosenAnimal}</h2>
    <Line
      data={lineData}
    />
     </>
  )
}

export default TrendChart