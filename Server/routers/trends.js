import express from 'express';
import { readDataset } from '../utils/read-db.js';

const router = express.Router();


/**
 * @swagger
 * /api/trends:
 *   get:
 *     summary: Returns all the entries in the trends collection
 *     description: Returns all the entries in the trends collection
 *     parameters:
 *       - in: query
 *         name: year
 *         required: false
 *         schema:
 *           type: integer
 *       - in: query
 *         name: country
 *         required: false
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A list of trends.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *          
 *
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
    trendsData = trends.filter(() => country === 'Canada');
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
router.get('/:speciesName', (req, res) => {
  // send stub/mock data / this will be implemented in phase 3!
  const mockData = [{
    'country':'Canada',
    'year':'1996',
    'emission':'3',
    'wildlife': '10',
    'animalName': 'Eubalaena glacialis'
  },
  {
    'country':'Canada',
    'year':'2002',
    'emission':'12',
    'wildlife': '6',
    'animalName': 'Eubalaena glacialis'
  },
  {
    'country':'Canada',
    'year':'2007',
    'emission':'4',
    'wildlife': '3',
    'animalName': 'Eubalaena glacialis'
  },
  {'country':'Canada',
    'year':'2009',
    'emission':'20',
    'wildlife': '1',
    'animalName': 'Eubalaena glacialis'
  }];
  res.json(mockData);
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
