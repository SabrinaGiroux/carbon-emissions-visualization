// a route to match the animal and emission datas together
// used by the emission map

import express from 'express';
import { queryDBData } from '../utils/cache-db.js';
// import { readDB } from '../utils/read-db.js';

// factory function
export default function createEmissionChartsRouter() {
  const router = express.Router();

  /**
   * @swagger
   * /api/charts/matching_data/{country}:
   *   get:
   *     summary: Get a merged emissions + endangered animal data from route
   *     description: Matches dataset by country + year, return emi vs animal datas
   *     parameters:
   *       - in: path
   *         name: country
   *         required: true
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: Merged data of emissions and endangered animals per year
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *       404:
   *          description: Error if no matching entries were found
   */

  router.get('/matching_data/:country', async (req, res) => {
    const countryParam = req.params.country.toLowerCase();

    try {
      const merged = await queryDBData.getCachedData('getMergedDataByCountry', countryParam);
      // const merged = await readDB.getMergedDataByCountry(countryParam);

      if(merged.length === 0){
        return res.status(404).json({ error: 'No Data Merged' });
      }

      res.json(merged);
    } catch{
      res.status(500).json({ error: 'Failed to merge datasets' });
    }
    
  });
  return router;
}
