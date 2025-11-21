import express from 'express';
// import { getDBData } from '../utils/cache-db.js';
// import { readDB } from '../utils/read-db.js';
import { queryDBData } from '../utils/cache-db.js';

// factory function
export default function createEmissionRouter() {
  const emissionRouter = express.Router();
  
  /**
 * @swagger
 * /api/emission:
 *   get:
 *     summary: Returns all the entries in the emissions collection
 *     description: Returns all the entries in the emissions collection
 *     parameters:
 *       - in: query
 *         name: country
 *         required: false
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A list of emissions.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *          
 *
*/
  emissionRouter.get('/', async (req, res) => {
    const { country } = req.query;
    try{
      let results;

      // get emission per country
      if (country) {
        results = await queryDBData.getCachedData('getEmissionsByCountry', country.toLowerCase());
        // results = await readDB.getEmissionsByCountry(country.toLowerCase());
        
        if (results.length === 0) {
          return res.status(404).json({ error: 'No Country Matching' });
        }
        
      }else {
        results = await queryDBData.getDBData('emissions');
        // results = await readDB.readDataset('emissions');
      }
      res.json(results);
    }catch{
      return res.status(500).json({ error: 'Emissions data could not be loaded' });
    }

  });


  /**
   * @swagger
   * /api/emission/countries:
   *   get:
   *     summary: Get list of all countries with coordinates
   *     description: Returns unique list of countries with emissions data
   *     responses:
   *       200:
   *         description: List of countries with coordinates
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *       404:
   *         description: Error if no matching entries were found
   */

  emissionRouter.get('/countries', async (req, res) => {
    try {
      // get unique country + location
      const countries = await queryDBData.getUniqueCountriesData();
      // const countries = await readDB.getUniqueCountries();

      if(countries.length === 0){
        return res.status(404).json({ error: 'No Country Matching' });
      }

      res.json(countries);

    } catch{
      return res.status(500).json({ error: 'Countries data could not be loaded',});
    }
  });

  
  /**
 * @swagger
 * /api/emission/{country}:
 *   get:
 *     summary: Returns all the emissions based on the country parameter
 *     description: Returns all the emissions based on the country parameter
 *     parameters:
 *       - in: path
 *         name: country
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A list of emissions for that specific country.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *       404:
 *         description: Error if no matching entries were found
 */

  emissionRouter.get('/:country', async (req, res) => {
    const {country} = req.params;
    try {
      const countryLower = country.toLowerCase();
      const results = await queryDBData.getCachedData('getEmissionsByCountry', countryLower);
      // const results = await readDB.getEmissionsByCountry(countryLower);

      if(results.length === 0){
        return res.status(404).json({ error: 'No Country Matching' });
      }

      res.json(results);
    }catch{
      return res.status(500).json({ error: 'Emissions data by country could not be loaded' });
    }
  });
  
  return emissionRouter;
}
