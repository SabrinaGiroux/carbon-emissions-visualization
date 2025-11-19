// a route to match the animal and emission datas together
// used by the emission map

import express from 'express';

// factory function
export default function createEmissionChartsRouter(readDataset) {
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
   *        404:
   *          description: Error if no matching entries were found
   */

  router.get('/matching_data/:country', async (req, res) => {
    const countryParam = req.params.country.toLowerCase();

    try {
      const emissions = await readDataset('emissions');
      const animals = await readDataset('endangered_animals');

      // Filter by country
      const filteredEmissions = emissions.filter(
        e => e.country?.toLowerCase() === countryParam
      );

      const filteredAnimals = animals.filter(
        a => a.country?.toLowerCase() === countryParam
      );

      // Count animals per year
      const animalCountsByYear = filteredAnimals.reduce((acc, r) => {
        acc[r.year] = (acc[r.year] || 0) + 1;
        return acc;
      }, {});

      // Merge datasets by year
      const merged = filteredEmissions.map(e => ({
        country: e.country,
        year: Number(e.year),
        lat: Number(e.lat),
        lng: Number(e.lng),
        emissions: Number(e.totalEmission),
        endangeredRecordCount: animalCountsByYear[e.year] ?? 0
      }));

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
