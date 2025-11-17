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

    const { year, country, species } = req.query;
    let trendsData = trends;

    if (year){
      // filter trends by year
      trendsData = trendsData.filter((trend) => trend.year === year);
    }

    if (country){
      // filter trends by country
      trendsData = trendsData.filter((trend) => trend.country === country);
    }


    if (species){
      // filter trends by species
      trendsData = trendsData.filter((trend) => trend.animalName  === species);
    }
    
    // sort by year by default
    trendsData.sort((a, b) => a.year - b.year);
      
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
    const trends = await getTrends();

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
router.get('/species/:speciesName', async (req, res) => {
  try {
    const trends = await getTrends();

    const speciesName = req.params.speciesName;

    const filteredTrends = trends.filter((trend)=> trend.animalName === speciesName);
      
    res.json(filteredTrends);
  } catch (error){
    console.error('Error: ', error);
    return res.status(500).json({ error: 'Could not load trends data' });
  }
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
router.get('/years/:minYear/:maxYear', async (req, res) => {
  try {
    const trends = await getTrends();

    const { maxYear, minYear } = req.params;

    // Convert min and Max year to a number
    const max = Number(maxYear) || 2016;
    const min = Number(minYear) || 1990;
    
    if (min < 1990 || max > 2016 || min > max){
      res.status(400).json({ error: 'years must be between 1990 and 2016 (inclusive)' });
      return;
    };

    const filteredTrends = trends.filter((trend)=> {
      return Number(trend.year) >= min && Number(trend.year) <= max;
    });
      
    res.json(filteredTrends);
  } catch (error){
    console.error('Error: ', error);
    return res.status(500).json({ error: 'Could not load trends data' });
  }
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
