import Globe from 'react-globe.gl';
import markeIcon from '../source/location.png';
// https://github.com/vasturiano/react-globe.gl/blob/master/example/html-markers/index.html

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
    country: e.country,
    year: e.year,
    size: 35,
    imgUrl: markeIcon
  }));

  const markers = (d) => {
    const el = document.createElement('img');
    el.src = d.imgUrl;
    el.style.width = `${d.size}px`;
    el.style.height = `${d.size}px`;
    el.style.transition = 'opacity 250ms';
    el.style.cursor = 'pointer';
    el.style['pointer-events'] = 'auto';

    el.title = `${d.speciesName} — ${d.country}`;

    el.onclick = () => {
      setSelectedAnimal({
        speciesName: d.speciesName,
        country: d.country,
        year: d.year
      });
    };
    return el;
  };

  return (
    <div id='globe'>

      {/* Globe component */}
      <Globe 
        height={600}
      // Design used
        globeImageUrl='//unpkg.com/three-globe/example/img/earth-blue-marble.jpg'
        // Displays the markers on the globe
        htmlElementsData={gData}
        htmlElement={markers}
        htmlElementVisibilityModifier={(el, isVisible) => el.style.opacity = isVisible ? 1 : 0}
      />
    </div>
  );
};

export default GlobeComponent;