// this is a stub with hard coded data for now
import express from 'express';
const emissionRouter = express.Router();

// stub hard coded
const emissions = [
  { country: 'Canada', year: 1990, total_emissions: 2.91},
  { country: 'Burkina Faso', year: 2013, total_emissions: 11.79 },
  { country: 'Belarus', year: 2013, total_emissions: 57.2 },
  { country: 'France', year: 2006, total_emissions: 307.75 },
  { country: 'Mexico', year: 2002, total_emissions: 408.32 }
];


//default
emissionRouter.get('/', (req, res) => {
  const { country, year } = req.query;

  let results = emissions;

  if (country) {
    results = results.filter(e => e.country === country);
  }

  if (year) {
    results = results.filter(e => e.year === year);
  }

  res.json(results);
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
  const results = emissions.filter(e => e.year === parseInt(year));

  if (results.length === 0) {
    return res.status(404).json({ error: 'No Year Matching' });
  }

  res.json(results);
});

export default emissionRouter;