// eslint-disable-next-line no-unused-vars
import { read } from 'fs';
import { db } from '../db/db.js';
import { getDBData } from '../utils/cache-db.js';

/***
 * @param collection
 * @return data
 * Returns all the entries from the collection in the database
 */
export async function readDataset(collection, filter = {}){
  try{
    await db.setCollection(collection);
    const data = await db.findData(filter);
    return data;
  } catch(e){
    console.error('Could not read from the database');
  }
}

export async function readDistinctDataset(collection, field, filter = {}){
  try{
    await db.setCollection(collection);
    const data = await db.distinct(field, filter);
    return data;
  } catch(e){
      console.error('Could not read from the database');
      throw(e);
  }
}


/**
 * Get trends using data from emissions and endangered animals
 */
async function getTrends(){
  const animalData = await getDBData('endangered_animals');
  const emissionsData = await getDBData('emissions');

  const animalsByYearAndCountry = {};

  // Get occurences of species per country as well as per  year
  animalData.forEach((row)=>{
    const key = `${row.country}-${row.year}-${row.speciesName}`;

    if (!animalsByYearAndCountry[key]){
      animalsByYearAndCountry[key] = 0;
    }
    animalsByYearAndCountry[key] += 1;
  });

  const trendsData = [];
  emissionsData.forEach((row)=>{
    // Had to research how to get all keys for an object
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys
    Object.keys(animalsByYearAndCountry).forEach((key)=>{
      const [country, year, animalName] = key.split('-');

      // Ensure country name is lowercase and sliced for comparison
      const safeRowCountry = row.country?.slice(0, 2).toLowerCase() ?? null;
      const safeCountry = country?.slice(0, 2).toLowerCase() ?? null;
      
      if (safeCountry === null || safeRowCountry === null){
        return;
      }

      if (safeRowCountry.includes(safeCountry) && row.year === year) {
        trendsData.push({
          'country': row.country,
          'year': row.year,
          'emission': row.totalEmission,
          'wildlife': animalsByYearAndCountry[key],
          'animalName': animalName
        });
      }
     
    });

  });

  return trendsData;
}


export const readDB = {readDataset, getTrends, readDistinctDataset};
export default readDB;
