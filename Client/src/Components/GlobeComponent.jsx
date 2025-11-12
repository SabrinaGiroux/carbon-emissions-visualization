import Globe from 'react-globe.gl';

// https://github.com/vasturiano/react-globe.gl/blob/master/example/html-markers/index.html
const markerSvg = 
  `<svg viewBox="-4 0 36 36">
    <path fill="currentColor" d="M14,0 C21.732,0 28,5.641 28,12.6 C28,23.963 14,36 14,36 C14,36 0,24.064 0,12.6 C0,5.641 6.268,0 14,0 Z"></path>
    <circle fill="black" cx="14" cy="14" r="7"></circle>
  </svg>`;

/***
 * @param endangeredAnimals
 * @return globe
 * Creates the globe component which returns markers on the globe for the documented animals at the selected year
 */
function GlobeComponent({endangeredAnimals, setSelectedAnimal}){
  
  // Gets data for the markdown
  const gData = endangeredAnimals.map((e) => ({
    lat: parseFloat(e.latitude),
    lng: parseFloat(e.longitude),
    speciesName: e.speciesName,
    year: e.year,
    size: 35,
    color: 'gray'
  }));

  return (
    <div id='globe'>
      {/* Globe component */}
      <Globe
      // Design used
        globeImageUrl='//unpkg.com/three-globe/example/img/earth-blue-marble.jpg'
        // Displays the markers on the globe
        htmlElementsData={gData}
        htmlElement={d => {
          const el = document.createElement('div');
          el.innerHTML = markerSvg;
          el.style.color = d.color;
          el.style.width = `${d.size}px`;
          el.style.transition = 'opacity 250ms';

          el.style['pointer-events'] = 'auto';
          el.style.cursor = 'pointer';
          // When a marker is clicked, the data is shown on the console
          el.onclick = () => setSelectedAnimal(d.speciesName);
          return el;
        }}
        htmlElementVisibilityModifier={(el, isVisible) => el.style.opacity = isVisible ? 1 : 0}
      />
    </div>
  );
};

export default GlobeComponent;