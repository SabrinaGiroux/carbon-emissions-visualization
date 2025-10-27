import express from 'express';
// import { db } from '../db/db.js';
export const router = express.Router();

const animalData = [
  {
    '_id': '68ff87c6bfce5041bb9a564f',
    'speciesName': 'Cricetus cricetus',
    'year': '2016',
    'longitude': '17.08332',
    'latitude': '47.91543'
  },
  {
    '_id': '68ff87c6bfce5041bb9a5650',
    'speciesName': 'Gymnobelideus leadbeateri',
    'year': '2016',
    'longitude': '146.11766',
    'latitude': '-37.68009'
  },
  {
    '_id': '68ff87c6bfce5041bb9a5651',
    'speciesName': 'Gymnobelideus leadbeateri',
    'year': '2016',
    'longitude': '145.80496',
    'latitude': '-37.78843'
  },
  {
    '_id': '68ff87c6bfce5041bb9a5652',
    'speciesName': 'Gymnobelideus leadbeateri',
    'year': '2015',
    'longitude': '145.87726',
    'latitude': '-37.81905'
  },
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
  const speciesName = req.query.speciesName;

  let results = animalData;    

  if(year){
    results = results.filter(r => r.year === year);
  }
  if(speciesName){
    results = results.filter(r => r.speciesName === speciesName);
  }

  res.json(results); 
});

// Filter data by year
router.get('/year/:year', (req, res) => {
  const { year } = req.params;
  const results = animalData.filter(r => r.year === year);

  if (results.length === 0) {
    return res.status(404).json({ error: 'No data was documented for the selected year' });
  }

  res.json(results);
});

router.get('/speciesName/:speciesName', (req, res) => {
  const { speciesName } = req.params;
  const results = animalData.filter(r => r.speciesName === speciesName);

  if (results.length === 0) {
    return res.status(404).json({ error: 'No data was documented for the selected animal' });
  }

  res.json(results);
});

export default router;