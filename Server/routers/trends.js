import express from 'express';

const router = express.Router();


router.get('/', async (req, res) => {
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


export default router;
