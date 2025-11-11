import React, { useEffect, useState } from 'react';
import Globe from 'react-globe.gl';

const GlobeComponent = () => {
  return (
    <div id='globe'>
      <Globe
        globeImageUrl='//unpkg.com/three-globe/example/img/earth-blue-marble.jpg'
      />
    </div>
  );
};

export default GlobeComponent;