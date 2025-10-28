// this is a stub with hard coded data for now
import express from 'express';
const emissionRouter = express.Router();
import { readDataset } from '../utils/read-db.js';

// stub hard coded
const emissions = [
  { country: 'Canada', year: 1990, totalEmission: 2.91},
  { country: 'Burkina Faso', year: 2013, totalEmission: 11.79 },
  { country: 'Belarus', year: 2013, totalEmission: 57.2 },
  { country: 'France', year: 2006, totalEmission: 307.75 },
  { country: 'Mexico', year: 2002, totalEmission: 408.32 }
];


//default
emissionRouter.get('/', (req, res) => {
  try{
    const { country, year } = req.query;

    let results = emissions;

    if (country) {
      results = results.filter(e => e.country === country);
    }

    if (year) {
      results = results.filter(e => e.year === year);
    }
    res.json(results);

  }catch(error){
    res.status(500).json({ error: 'Failed loading emission data' });
  }


});


// by country
emissionRouter.get('/:country', (req, res) => {
  const {country} = req.params;
  const results = emissions.filter(e => e.country === country);

  if (results.length === 0) {
    return res.status(404).json({ error: 'No Country Matching' });
  }

  res.json(results);
});


// filter by year
emissionRouter.get('/year/:year', (req, res) => {
  const { year } = req.params;
  const results = emissions.filter(e => e.year === year);

  if (results.length === 0) {
    return res.status(404).json({ error: 'No Year Matching' });
  }

  res.json(results);
});

export default emissionRouter;