import express from 'express';
import { getDBData } from '../utils/cache-db.js';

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
      const emissions = await getDBData('emissions');
      let results = emissions;

      // country
      if (country) {
        const countryLower = country.toLowerCase();
        results = results.filter(e => 
          e.code?.toLowerCase() === countryLower || 
          e.country?.toLowerCase().includes(countryLower)
        );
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
      const emissions = await getDBData('emissions');
      
      // get unique country + location
      const countriesMap = new Map();

      emissions.forEach(e => {
        const key = e.code || e.country;
        if (key && !countriesMap.has(key)) {
          countriesMap.set(key, {
            code: e.code,      
            country: e.country,
            lat: Number(e.lat), 
            lng: Number(e.lng)
          });
        }
      });

      const countries = Array.from(countriesMap.values()).sort((a, b) => 
        a.country.localeCompare(b.country)
      );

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
      const emissions = await getDBData('emissions');
      const countryLower = country.toLowerCase();

      // code or country to be sure
      const results = emissions.filter(e => 
        e.code?.toLowerCase() === countryLower ||
        e.country?.toLowerCase() === countryLower
      );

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
