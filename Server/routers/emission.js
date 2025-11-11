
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

    //   let results = emissions;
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


  // by country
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


  // filter by year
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


  // get alls year available for a country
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

// export default emissionRouter;