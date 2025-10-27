import express from 'express';
import filterEndangeredSpeciesData from '../utils/seed'
export const router = express.Router();

const animalData = [
    {
        species_name: 'Moose',
        year: 2025,
        longitude: -106.346771,
        latitude: 56.130366
    },
    {
        species_name: 'Beaver',
        year: 2025,
        longitude: -106.346771,
        latitude: 56.130366
    },
    {
        species_name: 'Grizzly Bear',
        year: 2025,
        longitude: -106.346771,
        latitude: 56.130366
    },
    {
        species_name: 'Caribou',
        year: 2025,
        longitude: -106.346771,
        latitude: 56.130366
    },
    {
        species_name: 'Canada Lynx',
        year: 2025,
        longitude: -106.346771,
        latitude: 56.130366
    }
]

// const animalData = await filterEndangeredSpeciesData();

router.get('/', (res, req) => {
    let results = animalData;

    const { year } = req.query;
    if (year){
        results = results.filter(r => r.year === year);
    }

    res.json = results 
})

router.get('/:year', (req, res) => {
  const { year } = req.params;
  const results = animalData.filter(r => e.year === year);

  if (results.length === 0) {
    return res.status(404).json({ error: 'No data was documented for the selected year' });
  }

  res.json(results);
});