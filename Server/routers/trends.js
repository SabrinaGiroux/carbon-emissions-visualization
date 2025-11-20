import express from 'express';
import {readDB} from '../utils/read-db.js';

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
    const trends = await readDB.getTrends();

    const { year, country, species } = req.query;
    let trendsData = trends;

    if (year){
      // filter trends by year
      trendsData = trendsData.filter((trend) => trend.year === year);
    }

    if (country){
      // filter trends by country
      trendsData = trendsData.filter((trend) => {
        return country.toLowerCase().includes(trend.country.toLowerCase());
      });
    }


    if (species){
      // filter trends by species
      trendsData = trendsData.filter((trend) => trend.animalName.toLowerCase()  === 
        species.toLowerCase());
    }
    
    // sort by year by default
    trendsData.sort((a, b) => a.year - b.year);
      
    res.json(trendsData);
  } catch (error){
    console.error('Error: ', error);
    return res.status(500).json({ error: 'Could not load trends data' });
  }
});

