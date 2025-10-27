import express from 'express';
import { readDataset } from '../utils/read-db';

const router = express.Router();


router.get('/', async (req, res) => {
  // get possible query strings for filtering
  const { year, country } = req.query;

  if (year){
    // filter trends by year
  }

  if (country){
    // filter trends by country
  }

  throw Error("route not yet implemented")
});

router.get('/summary', (req, res) => {
  // get trends data and return info such as highest/lowest correlation between emissions and endangered animals found

  throw Error("route not yet implemented")
})

router.get('/speciesId', (req, res) => {
  // get trends by a specific species to see if some animals are more affected by emissions

  throw Error("route not yet implemented")
})


export default router;
