import * as cache from '../utils/cache.js';
import { readDB } from '../utils/read-db.js';


/***
 * @return animalData
 * Reads from the database and caches the data for future uses
 * Verfies if there is any stored data in the cache
 * If there is none, it reads from the db and stores the metadata in the cache
 */
export async function getDBData(dbCollection, filter = {}){
  const cacheKey = `${dbCollection}:${JSON.stringify(filter)}`;
  let data = cache.get(cacheKey);
  if(!data){
    console.log('Data is not stored in cache: Reading from the DB');
    data = await readDB.readDataset(dbCollection, filter);
    cache.set(cacheKey, data);
  } else{
    console.log('Data is stored in cache: Reading from cache');
  }
  return data;
}

/***
 * @return animalData
 * Reads from the database and caches the data for future uses
 * Verfies if there is any stored data in the cache
 * If there is none, it reads from the db and stores the metadata in the cache
 */
export async function getDistinctDBData(dbCollection, field, filter){
  const cacheKey = `${dbCollection}:${JSON.stringify(filter)}:${field}`;
  let data = cache.get(cacheKey);
  if(!data){
    console.log('Data is not stored in cache: Reading from the DB');
    data = await readDB.readDistinctDataset(dbCollection, field, filter);
    cache.set(cacheKey, data);

  } else{
    console.log('Data is stored in cache: Reaching from cache');
  }
  return data;
}

export const queryDBData = {
  getDBData,
  getDistinctDBData
};

export default queryDBData;