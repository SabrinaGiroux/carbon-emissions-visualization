import express from 'express';
import { readDB } from '../utils/read-db.js';
export const router = express.Router();
import * as cache from '../utils/cache.js';

const TTL = 10 * 60 * 1000;

async function getAnimalData(){
  let animalData = cache.get('endangered_animals');
  if(!animalData){
    console.log('Data is not stored in cache: Reading from the DB');
    animalData = await readDB.readDataset('endangered_animals');
    cache.set('endangered_animals', animalData, TTL);
  } else{
    console.log('Data is stored in cache: Reaching from cache');
  }
  return animalData;
}

/**
 * @swagger
 * /api/endangered_animal:
 *   get:
 *     summary: Returns all the entries in the endangered_animals collection
 *     description: Returns all the entries in the endangered_animals collection
 *     parameters:
 *       - in: query
 *         name: year
 *         required: false
 *         schema:
 *           type: integer
 *       - in: query
 *         name: speciesName
 *         required: false
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A list of endangered animals.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *          
 *
*/
router.get('/', async (req, res) => {
  const year = req.query.year;
  const speciesName = req.query.speciesName;

  try{
    // const animalData = await readDB.readDataset('endangered_animals');
    const animalData = await getAnimalData();
    let results = animalData;
    if(year){
      results = results.filter(r => r.year === year);
    }
    if(speciesName){
      results = results.filter(r => r.speciesName === speciesName);
    }

    res.json(results);   
  } catch(e){
    console.log(e);
    return res.status(500).json({ error: `Server could not load data` });
  } 
});



/**
 * @swagger
 * /api/endangered_animal/logYear:
 *   get:
 *     summary: Returns all the recorded years and filters based on null and duplicated data
 *     description: Returns all the recorded years and filters based on null and duplicated data
 *          
 *
*/
router.get('/logYear', async (req, res) => {
  try{
    // const logYear = await readDB.readDataset('endangered_animals');
    const logYear = await getAnimalData();
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
    // https://stackoverflow.com/questions/20069828/how-to-convert-set-to-array
    const uniqueYears = [...new Set(logYear.
      map((animal) => Number(animal.year)).
      filter((year) => !isNaN(year)))].
      sort((a, b) => a - b);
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
  // const animalData = await readDB.readDataset('endangered_animals');
  const animalData = await getAnimalData();
  const results = animalData.filter(r => r.year === year);

  if (results.length === 0) {
    return res.status(404).json({ error: 'No data was documented for the selected year' });
  }

  res.json(results);
});



/**
 * @swagger
 * /api/endangered_animal/speciesName/{speciesName}:
 *   get:
 *     summary: Returns all the species based on the name parameter
 *     description: Returns all the species based on the name parameter
 *     parameters:
 *       - in: path
 *         name: speciesName
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A list of endangered animals for that specific species.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *       404:
 *         description: Error if no matching entries were found
 */
router.get('/speciesName/:speciesName', async (req, res) => {
  const { speciesName } = req.params;
  // const animalData = await readDB.readDataset('endangered_animals');
  const animalData = await getAnimalData();
  const results = animalData.filter(r => r.speciesName === speciesName);

  if (results.length === 0) {
    return res.status(404).json({ error: 'No data was documented for the selected animal' });
  }

  res.json(results);
});


/**
 * @swagger
 * /api/endangered_animal/record/{country}:
 *   get:
 *     summary: Returns all instances based on the country parameter
 *     description: Returns all instances based on the country parameter
 *     parameters:
 *       - in: path
 *         name: country
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: The total individuals found per year, at a selected country
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       404:
 *         description: Error if no matching entries were found
 */
router.get('/record/:country', async (req, res) => {
  const { country } = req.params;
  // const animalData = await readDB.readDataset('endangered_animals');
  const animalData = await getAnimalData();
  const results = animalData.filter(r => r.country === country);

  if (results.length === 0) {
    return res.status(404).json({ error: 'No data was documented for the selected country' });
  }

  // Count the number of endangered species records per year
  const totalPerCountry = results.reduce((acc, cur) => {
    const year = cur.year;
    // Add 1 to the current count for that year
    acc[year] = (acc[year] || 0) + 1;
    return acc;
    // Initializes the object (starts with nothing)
  }, {});

  res.json({
    country,
    totalPerCountry
  });
});


/**
 * @swagger
 * /api/endangered_animal/species-record/{speciesName}:
 *   get:
 *     summary: Returns all instances based on the name parameter
 *     description: Returns all instances based on the name parameter
 *     parameters:
 *       - in: path
 *         name: speciesName
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: All the countries and instances found based on the specie selected
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       404:
 *         description: Error if no matching entries were found
 */
router.get('/species-record/:speciesName', async (req, res) => {
  const { speciesName } = req.params;
  // const animalData = await readDB.readDataset('endangered_animals');
  const animalData = await getAnimalData();
  const results = animalData.filter(r => r.speciesName === speciesName);

  if (results.length === 0) {
    return res.status(404).json({ error: 'No data was documented for the selected animal' });
  }

  // Count the number of endangered species records per year
  const totalPerCountry = results.reduce((acc, cur) => {
    const year = cur.year;
    const country = cur.country;
    // If the country isn't added, initialize it as an empty object
    if (!acc[country]){
      acc[country] = {};
    }
    // Increament the count for that country
    acc[country][year] = (acc[country][year] || 0) + 1;
    return acc;
    // Initializes the object (starts with nothing)
  }, {});

  res.json({
    speciesName,
    totalPerCountry
  });
});

/**
 * @swagger
 * /api/endangered_animal/species-record/{speciesName}/{country}:
 *   get:
 *     summary: Returns all instances based on the name and country parameter
 *     description: Returns all instances based on the name and country parameter
 *     parameters:
 *       - in: path
 *         name: speciesName
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: country
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: All instances found based on the specie and country selected
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       404:
 *         description: Error if no matching entries were found
 */
router.get('/species-record/:speciesName/:country', async (req, res) => {
  const { speciesName, country } = req.params;
  // const animalData = await readDB.readDataset('endangered_animals');
  const animalData = await getAnimalData();
  const results = animalData.filter(r => r.speciesName === speciesName && r.country === country);

  if (results.length === 0) {
    return res.status(404).json({ error: 'No data was documented for the selected animal' });
  }

  // Count the number of endangered species records per year
  const totalInCountry = results.reduce((acc, cur) => {
    const year = cur.year;
    // Increament the count for that country
    acc[year] = (acc[year] || 0) + 1;
    return acc;
    // Initializes the object (starts with nothing)
  }, {});

  res.json({
    speciesName,
    totalInCountry
  });
});

export default router;