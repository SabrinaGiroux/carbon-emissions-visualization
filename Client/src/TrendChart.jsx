import { Line } from 'react-chartjs-2';

function TrendChart({chosenCountry}){

  // Fetch from the trends route (this can be moved to another file)
  const countryTrends = fetch(`/api/trends?country=${chosenCountry}`)
  .then(response => {
    if (response != response.ok){
      throw Error(response.message);
    }
    return response.json()
  })
  .then(result=>{
    return result;
  });
  
   // Format the values returned from trends properly
  const lineData = {
    labels: countryTrends.years,

    datasets: [
      {
        label: 'Emission Totals',
        data: countryTrends.emissions,
      },
      {
        label: 'Emission Totals',
        data: countryTrends.emissions,
      }
    ]
  };

  return (
    <Line
      data={countryTrends}
    />
  )
}

export default TrendChart