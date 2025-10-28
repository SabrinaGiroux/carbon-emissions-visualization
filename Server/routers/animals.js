import express from 'express';
import { readDataset } from '../utils/read-db.js';
export const router = express.Router();

const animalData = await readDataset('endangered_animals');

/***
 * Returns all the entries in the endangered_animals collection
 */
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

/***
 * Returns all the species based on the year parameter
 */
router.get('/year/:year', (req, res) => {
  const { year } = req.params;
  const results = animalData.filter(r => r.year === year);

  if (results.length === 0) {
    return res.status(404).json({ error: 'No data was documented for the selected year' });
  }

  res.json(results);
});

/***
 * Returns all the species based on the name parameter
 */
router.get('/speciesName/:speciesName', (req, res) => {
  const { speciesName } = req.params;
  const results = animalData.filter(r => r.speciesName === speciesName);

  if (results.length === 0) {
    return res.status(404).json({ error: 'No data was documented for the selected animal' });
  }

  res.json(results);
});

export default router;