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
 *       500:
 *         description: Returns an error if could not load trend data
 *          
 *
*/
router.get('/', async (req, res) => {
  try {
    const { year, country, species } = req.query;

    const query = {};

    // Create query based on user query strings
    if (year) query.year = year;
    if (country) query.country = new RegExp(country, 'i');
    if (species) query.animalName = new RegExp(`^${species}$`, 'i'); 

    const trendsData = await readDB.getTrends(query);
      
    res.json(trendsData);
  } catch (error){
    console.error('Error: ', error);
    return res.status(500).json({ error: 'Could not load trends data' });
  }
});

export default router;