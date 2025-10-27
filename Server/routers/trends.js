import express from 'express';
import { db } from '../db/db.js'


const router = express.Router();

router.get('/', (req, res) => {
  // get possible query strings for filtering
  const { year, country } = req.query;

  if (year){
    // filter trends by year
  }

  if (country){
    // filter trends by country
  }

  throw Error("route not yet implemented")
});

router.get('/summary', (req, res) => {
  // get trends data and return info such as highest/lowest correlation between emissions and endangered animals found

  throw Error("route not yet implemented")
})

router.get('/speciesId', (req, res) => {
  // get trends by a specific species to see if some animals are more affected by emissions

  throw Error("route not yet implemented")
})

async function getTrendsFromDatabase(){
  try {
    
    await db.connect("WebDevProject");
    await setCollection("trends");

    const trendsData = db.readAll()

    return trendsData;
  }
  catch {

  }
}


export default router;
