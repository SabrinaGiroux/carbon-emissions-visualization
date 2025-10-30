import express from 'express';
import { readDataset } from '../utils/read-db.js';

const router = express.Router();

/** 
 * Gets all trends optionally filtered by year or country
 */
router.get('/', async (req, res) => {
  const trends = await readDataset('trends');

  const { year, country } = req.query;
  let trendsData = trends;

  if (year){
    // filter trends by year
    trendsData = trends.filter(() => year === 2009);
  }

  if (country){
    // filter trends by country
    trendsData = trends.filter(() => country === 'canada');
  }
  res.status(501).send('route not yet implemented!' + trendsData);

});

/**
 * Gets trends data and return info such as highest/lowest correlation
  between emissions and endangered animals found
 */
router.get('/summary', (req, res) => {
  res.status(501).send('route not yet implemented!');
});


/**
 * Get trends by a specific species to see if some animals 
 * are more affected by emissions
 */
router.get('/:speciesId', (req, res) => {
  res.status(501).send('route not yet implemented!');
});


/**
 * Gets trend data between a min and max year 
 */
router.get('/:minYear/:maxYear', (req, res) => {
  const { maxYear, minYear } = req.params;

  if (minYear < 1990 || maxYear > 2016 || minYear > maxYear){
    res.status(400).send('please enter the correct years');
    return;

  }
  res.status(501).send('route not yet implemented!');
});



export default router;
