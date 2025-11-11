import express from 'express';

// factory function
export default function createEmissionRouter(readDataset) {
  const emissionRouter = express.Router();
  
  /**
 * @swagger
 * /api/emission:
 *   get:
 *     summary: Returns all the entries in the emissions collection
 *     description: Returns all the entries in the emissions collection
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
 *         description: A list of emissions.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *          
 *
*/
  emissionRouter.get('/', async (req, res) => {
    const { country, year } = req.query;
    try{
      const emissions = await readDataset('emissions');
      let results = emissions;

      // country
      if (country) {
        results = results.filter(e => e.country === country);
      }
      
      // year
      if (year) {
        results = results.filter(e => e.year === year);
      }

      res.json(results);
    // eslint-disable-next-line no-unused-vars
    }catch(error){
      return res.status(500).json({ error: 'Emissions data could not be loaded' });
    }

  });

<<<<<<< HEAD
  // by country
=======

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
>>>>>>> aaac8c6d100630139d8b191b57820a302db05303
  emissionRouter.get('/:country', async (req, res) => {
    const {country} = req.params;
    //   const results = emissions.filter(e => e.country === country);
    try {
      const emissions = await readDataset('emissions');
      const results = emissions.filter(e => e.country === country);

      if(results.length === 0){
        return res.status(404).json({ error: 'No Country Matching' });
      }

      res.json(results);
    // eslint-disable-next-line no-unused-vars
    }catch(error){
      return res.status(500).json({ error: 'Emissions data by country not loaded' });
    }
  });


  /**
 * @swagger
 * /api/emission/year/{year}:
 *   get:
 *     summary: Returns all the emissions based on the year parameter
 *     description: Returns all the emissions based on the year parameter
 *     parameters:
 *       - in: path
 *         name: year
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A list of emissions for that specific year.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *       404:
 *         description: Error if no matching entries were found
 */
  emissionRouter.get('/year/:year', async (req, res) => {
    const { year } = req.params;
    //   const results = emissions.filter(e => e.year === year);
    try {
      const emissions = await readDataset('emissions');
      const results = emissions.filter(e => e.year === year);
      if (results.length === 0) {
        return res.status(404).json({ error: 'No Year Matching' });
      }

      res.json(results);
    // eslint-disable-next-line no-unused-vars
    } catch(error){
      return res.status(500).json({ error: 'Emissions data by year not loaded' });
    }
  });


  /**
 * @swagger
 * /api/emission/{country}/years:
 *   get:
 *     summary: Returns all the years available for a country
 *     description: Returns all the years available for a country
 *     parameters:
 *       - in: path
 *         name: country
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A list of years for that country
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *       404:
 *         description: Error if no matching entries were found
 */
  emissionRouter.get('/:country/years', async (req, res) => {
    const { country } = req.params;

    try {
      const emissions = await readDataset('emissions');
      const countryData = emissions.filter(e => 
        e.country.toLowerCase() === country.toLowerCase()
      );

      if (countryData.length === 0) {
        return res.status(404).json({ error: 'Country not found' });
      }

      const years = [...new Set(countryData.map(item => item.year))].sort();
      
      res.json(years);

    } catch (error) {
      console.error('Error loading years data:', error);
      return res.status(500).json({ error: 'Years data could not be loaded' });
    }
  });

  return emissionRouter;
}
