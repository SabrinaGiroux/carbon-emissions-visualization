import express from 'express';
export const router = express.Router();
import { queryDBData } from '../utils/cache-db.js';

/**
 * @swagger
 * /api/endangered_animal/logYear:
 *   get:
 *     summary: Returns all the recorded years and filters based on null and duplicated data
 *     description: Returns all the recorded years and filters based on null and duplicated data
*/
router.get('/logYear', async (req, res) => {
  try{
    // Verifies that the year value is not null
    const query = {year: { $nin: [null, '', 'null'] }};
    const logYear = await queryDBData.getDistinctDBData('endangered_animals', 'year', query);
    const uniqueYears = logYear;
        
    if (uniqueYears.length === 0) {
      return res.status(404).json({ error: 'Invalid route' });
    }

    res.json(uniqueYears);
  } catch(e){
    console.log(e);
    return res.status(500).json({ error: `Server could not load data` });
  }
});


/**
 * @swagger
 * /api/endangered_animal/year/{year}:
 *   get:
 *     summary: Returns all the species based on the year parameter
 *     description: Returns all the species based on the year parameter
 *     parameters:
 *       - in: path
 *         name: year
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: A list of endangered animals for that specific year.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *       404:
 *         description: Error if no matching entries were found
 */
router.get('/year/:year', async (req, res) => {
  const { year } = req.params;
  const filter = { year: year };
  const results = await queryDBData.getDBData('endangered_animals', filter);
   
  if (results.length === 0) {
    return res.status(404).json({ error: 'No data was documented for the selected year' });
  }

  res.json(results);
});

export default router;