import express from 'express';
import { readDataset } from '../utils/read-db.js';

const router = express.Router();

const trends = await readDataset('trends');

router.get('/', async (req, res) => {
  // get possible query strings for filtering
  const { year, country } = req.query;

  if (year){
    // filter trends by year
    trends.filter(() => year === 2009);
  }

  if (country){
    // filter trends by country
  }
  res.status(501).send('route not yet implemented!');

});

router.get('/summary', (req, res) => {
  // get trends data and return info such as highest/lowest correlation
  // between emissions and endangered animals found

  res.status(501).send('route not yet implemented!');
});

router.get('/speciesId', (req, res) => {
  // get trends by a specific species to see if some animals are more affected by emissions

  res.status(501).send('route not yet implemented!');
});


export default router;
