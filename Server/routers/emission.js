// this is a stub with hard coded data for now
import express from 'express';


// temporary commented for test to wrok

// let emissions = [];

// (async () => {
//   try {
//     emissions = await readDataset('emissions');
//   } catch (error) {
//     console.error('Error at emission load:', error);
//   }
// })();

// factory function
export default function createEmissionRouter(readDataset) {
  const emissionRouter = express.Router();
  //default
  emissionRouter.get('/', async (req, res) => {

    const { country, year} = req.query;

    //   let results = emissions;
    try{
      const emissions = await readDataset('emissions');
      let results = emissions;
      if (country) {
        results = results.filter(e => e.country === country);
      }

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
  return emissionRouter;
}

// export default emissionRouter;