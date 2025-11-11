import { useState, useEffect } from 'react'
// eslint-disable-next-line no-unused-vars
import reactLogo from './assets/react.svg'
// eslint-disable-next-line no-unused-vars
import viteLogo from '/earth-icon.svg'
import ClientDisplay from './ClientDisplay.jsx';
import './App.css';
import MapEmission from './Components/MapEmission.jsx';

function App() {
  // eslint-disable-next-line no-unused-vars
  const [count, setCount] = useState(0)
  // this below is just for the stub to display
  const [data, setData] = useState([]);

  useEffect(() => {
    // this is only for display purpose
    // setting to year = 2002 to limit nb of results shown on screen
    fetch('/api/emission?year=2002') 
      .then(res => res.json())
      .then(json => setData(json))
      .catch(error => console.error(error));
  }, []);


  return (
    <div>
      {/* the below name is tempo */}
      <h1>Environment App</h1>
      {/* <ClientDisplay data={data} /> */}
      <MapEmission />
    </div>
  )
}

export default App
