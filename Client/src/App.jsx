// eslint-disable-next-line no-unused-vars
import reactLogo from './assets/react.svg'
// eslint-disable-next-line no-unused-vars
import viteLogo from '/earth-icon.svg'
import ClientDisplay from './ClientDisplay.jsx';
import './App.css';
import MapEmission from './Components/MapEmission.jsx';
import './App.css'
import './Components/GlobeComponent.css'
import './Components/GlobeComponent.css'
import { EndangeredAnimalsLocation } from './Components/GlobeMarkers.jsx';

function App() {  
  return (
    <div>     
      <header>
        <h1>The impact of carbon emissions on wildlife</h1>
      </header>
      <section id="carbon-emission-intro">
        <p>
          Carbon emissions refer to the release of carbon compounds into the atmosphere. 
          These emissions have been increasing over the past decades, 
          contributing to global warming and negatively impacting ecosystems worldwide.
          Our team developed this project to explore whether carbon emissions have a direct impact on wildlife, 
          by analyzing open-source data on carbon emissions across the years and the number of endangered animals 
          recorded per year.
        </p>
        <p>
          To help visualize these changes, 
          our website features an interactive map that allows you to explore carbon emissions by country. 
          By selecting a region, you can observe how emission levels have evolved over time 
          and compare these trends to the recorded number of endangered animals throughout the years.
        </p>
      </section>
      <section>
         <MapEmission />
      </section>
      <section id="endangered-animals-into">
        <p>
          Following the map, 
          our project introduces the concept of endangered species and how wildlife populations are affected by human activity. 
          This section includes an interactive globe where you can select a year from a dropdown menu. 
          Once selected, markers will appear across the globe, 
          showing recorded observations of species and the locations where they have been documented.
        </p>
        <p>
          Using these recorded observations, 
          our system then displays a chart comparing carbon emission levels to the number of individuals observed 
          for the selected species, 
          allowing users to visualize potential relationships between pollution and wildlife population changes.
        </p>
      </section>
      <section>
        <EndangeredAnimalsLocation />
      </section>
      <footer>
        <p>© 2025 The impact of carbon emissions on wildlife</p>
        <p>
          <a href='https://www.climatewatchdata.org'>Climate Watch. 2024. Washington, DC: World Resources Institute. Available online</a>
        </p>
        <p>
          <a href='https://doi.org/10.15468/dl.k9psyy'>GBIF.org (06 October 2025) GBIF Occurrence Download</a>
        </p>
        <p>
          <a href="https://www.flaticon.com/free-icons/maps-and-location" title="maps and location icons">Maps and location icons created by Yuju - Flaticon</a>
        </p>
        <p>Team members: Sabrina Giroux, Hoang Trinh Nguyen, Mahek Patel</p>
      </footer>
    </div>
  )
}

export default App
