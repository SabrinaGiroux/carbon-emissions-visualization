import express from 'express';
export const router = express.Router();

const animalData = [
  {
    speciesName: 'Moose',
    year: 2025,
    longitude: -106.346771,
    latitude: 56.130366
  },
  {
    speciesName: 'Beaver',
    year: 2025,
    longitude: -106.346771,
    latitude: 56.130366
  },
  {
    speciesName: 'Grizzly Bear',
    year: 2025,
    longitude: -106.346771,
    latitude: 56.130366
  },
  {
    speciesName: 'Caribou',
    year: 2025,
    longitude: -106.346771,
    latitude: 56.130366
  },
  {
    speciesName: 'Canada Lynx',
    year: 2025,
    longitude: -106.346771,
    latitude: 56.130366
  }
];

// async function readEndangeredAnimalDataset(){
//     try{
//         await db.connect('WebDevProject');
//         console.log('Connected to the database');

//         await db.setCollection('endangered_animals');
//         const data = db.readAll()
//         return data;
//     }
//     catch(e){
//         console.error('Could not read the database');
//         console.dir(e);
//     }
// }

// const animalData = await readEndangeredAnimalDataset();

// Get all the data values
router.get('/', (req, res) => {
  const year = req.query.year;
  let results = animalData;    
  if (year){
    results = results.filter(r => r.year === year);
  }
  res.json(results); 
});

// Filter data by year
router.get('/:year', (req, res) => {
  const { year } = req.params;
  const results = animalData.filter(r => r.year === year);

  if (results.length === 0) {
    return res.status(404).json({ error: 'No data was documented for the selected year' });
  }

  res.json(results);
});

export default router;