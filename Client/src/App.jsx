import { useState, useEffect } from 'react'
// eslint-disable-next-line no-unused-vars
import reactLogo from './assets/react.svg'
// eslint-disable-next-line no-unused-vars
import viteLogo from '/earth-icon.svg'
import ClientDisplay from './ClientDisplay.jsx';
import './App.css';
import MapEmission from './Components/MapEmission.jsx';
import './App.css'
import './components/GlobeComponent.css'
import './components/GlobeComponent.css'
import { EndangeredAnimalsLocation } from './components/GlobeMarkers.jsx';

function App() {  
  return (
    <div>
      <h1>Environment App</h1>
      {/* <ClientDisplay data={data} /> */}
     
      <header>
        <h1>The impact of carbon emissions on wildlife</h1>
      </header>
      <section id="carbon-emission-intro">
        <p>Lorem ipsum dolor sit amet consectetur adipiscing elit. 
          Quisque faucibus ex sapien vitae pellentesque sem placerat. 
          In id cursus mi pretium tellus duis convallis. 
          Tempus leo eu aenean sed diam urna tempor. 
          Pulvinar vivamus fringilla lacus nec metus bibendum egestas. 
          Iaculis massa nisl malesuada lacinia integer nunc posuere. 
          Ut hendrerit semper vel class aptent taciti sociosqu. 
          Ad litora torquent per conubia nostra inceptos himenaeos.</p>
      </section>
      <section>
         <MapEmission />
      </section>
      <section id="endangered-animals-into">
        <p>Lorem ipsum dolor sit amet consectetur adipiscing elit. 
          Quisque faucibus ex sapien vitae pellentesque sem placerat. 
          In id cursus mi pretium tellus duis convallis. 
          Tempus leo eu aenean sed diam urna tempor. 
          Pulvinar vivamus fringilla lacus nec metus bibendum egestas. 
          Iaculis massa nisl malesuada lacinia integer nunc posuere. 
          Ut hendrerit semper vel class aptent taciti sociosqu. 
          Ad litora torquent per conubia nostra inceptos himenaeos.</p>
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
        <p>Team members: Sabrina Giroux, Hoang Trinh Nguyen, Mahek Patel</p>
      </footer>
    </div>
  )
}

export default App
