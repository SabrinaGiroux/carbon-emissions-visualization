import * as cache from '../utils/cache.js';
import { readDB } from '../utils/read-db.js';

// Expiry time of 10 minutes
const TTL = 10 * 60 * 1000;

/***
 * @return animalData
 * Reads from the database and caches the data for future uses
 * Verfies if there is any stored data in the cache
 * If there is none, it reads from the db and stores the metadata in the cache
 */
export async function getDBData(dbCollection){
  let data = cache.get('endangered_animals');
  if(!data){
    console.log('Data is not stored in cache: Reading from the DB');
    data = await readDB.readDataset(dbCollection);
    cache.set(dbCollection, data, TTL);
  } else{
    console.log('Data is stored in cache: Reaching from cache');
  }
  return data;
}