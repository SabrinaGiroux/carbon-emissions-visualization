import React, { useEffect, useState } from 'react';
import Globe from 'react-globe.gl';
import { EndangeredAnimalsLocation } from './GlobeMarkers'; 

const GlobeComponent = () => {
  return (
    <div id='globe'>
      <Globe
        globeImageUrl='//unpkg.com/three-globe/example/img/earth-blue-marble.jpg'
      />
      <EndangeredAnimalsLocation/>
    </div>
  );
};

export default GlobeComponent;