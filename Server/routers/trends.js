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
  try {
    const trends = await getTrends();

    const { year, country } = req.query;
    let trendsData = trends;

    if (year){
      // filter trends by year
      trendsData = trends.filter((trend) => trend.year === year);
    }

    if (country){
      // filter trends by country
      trendsData = trends.filter((trend) => trend.country === country);
    }
      
    res.json(trendsData);
  } catch (error){
    console.error('Error: ', error);
    return res.status(500).json({ error: 'Could not load trends data' });
  }
});


/**
 * @swagger
 * /api/trends/summary:
 *   get:
 *     summary: Gets trends data and return sorted emission/wildlife
 *     description: Gets trends data and return sorted emission/wildlife
 *     responses:
 *       200:
 *         description: A list of trends from sorted by emissions/wildlife occurences
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *
 */
router.get('/summary', async (req, res) => {
  try {
    const trends = await readDataset('trends');

    const {type = 'emission', order = 'asc'} = req.query;

    trends.sort((a, b)=>{
      return Number(a[type]) - Number(b[type]); 
    });

    if (order === 'desc'){
      trends.reverse();
    }
      
    res.json(trends);
  } catch (error){
    console.error('Error: ', error);
    return res.status(500).json({ error: 'Could not load trends data' });
  }
});




/**
 * @swagger
 * /api/trends/species/{speciesId}:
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
router.get('/species/:speciesName', (req, res) => {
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
 * /api/trends/years/{minYear}/{maxYear}:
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
 *         name: maxYear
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
router.get('/years/:minYear/:maxYear', (req, res) => {
  const { maxYear, minYear } = req.params;

  if (minYear < 1990 || maxYear > 2016 || minYear > maxYear){
    res.status(400).send('please enter the correct years');
    return;
  }

  
  res.status(501).send('route not yet implemented!');
});

/**
 * Get trends using data from emissions and endangered animals
 */
async function getTrends(){
  const animalData = await readDataset('endangered_animals');
  const emissionsData = await readDataset('emissions');

  const animalsByYearAndCountry = {};

  // Get occurences of species per country as well as per  year
  animalData.forEach((row)=>{
    const key = `${row.country}-${row.year}-${row.speciesName}`;

    if (!animalsByYearAndCountry[key]){
      animalsByYearAndCountry[key] = 0;
    }
    animalsByYearAndCountry[key] += 1;
  });

  console.log(animalsByYearAndCountry)
  

  const trendsData = [];
  emissionsData.forEach((row)=>{
    // Had to research how to get all keys for an object
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys
    Object.keys(animalsByYearAndCountry).forEach((key)=>{
      const [country, year, animalName] = key.split('-');

      if (row.country === country && row.year === year) {
        trendsData.push({
          'country': row.country,
          'year': row.year,
          'emission': row.totalEmission,
          'wildlife': animalsByYearAndCountry[key],
          'animalName': animalName
        });
      }
     
    });

  });

  return trendsData;
}

export default router;
