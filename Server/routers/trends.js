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
 * @swagger
 * /api/trends/summary:
 *   get:
 *     summary: Gets trends data and return info such as highest/lowest correlation
 *     description: Gets trends data and return info such as highest/lowest correlation
 *     responses:
 *       200:
 *         description: A list of trends with info such as highest/lowest correlation
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *
 */
router.get('/summary', (req, res) => {
  res.status(501).send('route not yet implemented!');
});




/**
 * @swagger
 * /api/trends/{speciesId}:
 *   get:
 *     summary: Returns all the trends for a specific animal
 *     description: Returns all the trends for a specific animal
 *     parameters:
 *       - in: path
 *         name: speciesId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A list of trends for that specific species.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *       404:
 *         description: Error if no matching entries were found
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
 * @swagger
 * /api/trends/{minYear}/{maxYear}:
 *   get:
 *     summary: Returns all the trends from one year to another
 *     description: Returns all the trends from one year to another
 *     parameters:
 *       - in: path
 *         name: minYear
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: minYear
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A list of trends for that specific timeframe.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *       404:
 *         description: Error if no matching entries were found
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
