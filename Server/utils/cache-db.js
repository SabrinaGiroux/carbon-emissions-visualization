import * as cache from '../utils/cache.js';
import { readDB } from '../utils/read-db.js';


/***
 * @return data
 * Reads from the database and caches the data for future uses
 * Verfies if there is any stored data in the cache
 * If there is none, it reads from the db and stores the metadata in the cache
 */
export async function getDBData(dbCollection, filter = {}){
  const cacheKey = `${dbCollection}:${JSON.stringify(filter)}`;
  let data = cache.get(cacheKey);
  if(!data){
    data = await readDB.readDataset(dbCollection, filter);
    cache.set(cacheKey, data);
  }
  return data;
}

/***
 * @return data
 * Reads from the database and caches the data for future uses
 * Verfies if there is any stored data in the cache
 * If there is none, it reads from the db and stores the metadata in the cache
 */
export async function getDistinctDBData(dbCollection, field, filter){
  const cacheKey = `${dbCollection}:${JSON.stringify(filter)}:${field}`;
  let data = cache.get(cacheKey);
  if(!data){
    data = await readDB.readDistinctDataset(dbCollection, field, filter);
    cache.set(cacheKey, data);

  }
  return data;
}

/**
 * @returns data
 * Checks if countries data is in cache
 * If not, calls readDb method getUniqueCountries
 * Stores data in the cache to be used after
 */
export async function getUniqueCountriesData(){
  const cacheKey = `emissions: countriesData`;
  let data = cache.get(cacheKey);
  if(!data){
    data = await readDB.getUniqueCountries();
    cache.set(cacheKey, data);

  }
  return data;
}

/**
 * @returns data
 * Used for caching emissions routes that require a filterMethods
 * Takes in a filterMethod and param
 * Stores data in the cache to be used after
 */
export async function getCachedData(filterMethod, param){
  const cacheKey = `emissions:${filterMethod}:${param}`;
  let data = cache.get(cacheKey);
  if(!data){

    if(filterMethod == 'getMergedDataByCountry'){
      data = await readDB.getMergedDataByCountry(param);
    } else if(filterMethod == 'getEmissionsByCountry'){
      data = await readDB.getEmissionsByCountry(param);
    } else{
      console.log('Invalid method name');
      return;
    }
    
    cache.set(cacheKey, data);
  }
  return data;
}

/**
 * @returns data
 * Used for caching trends routes that require a filter
 * Takes in a filter and calls readDb getTrends
 * Stores data in the cache to be used after
 */
export async function getTrendsData(filter){
  const cacheKey = `emissions:${JSON.stringify(filter)}`;
  let data = cache.get(cacheKey);
  if(!data){
    data = await readDB.getTrends(filter);
    cache.set(cacheKey, data);
  }
  return data;
}

export const queryDBData = {
  getDBData,
  getDistinctDBData,
  getUniqueCountriesData,
  getCachedData,
  getTrendsData
};

export default queryDBData;