// eslint-disable-next-line no-unused-vars
import { read } from 'fs';
import { db } from '../db/db.js';
import { getDBData } from '../utils/cache-db.js';

/***
 * @param collection
 * @param filter
 * @return data
 * Goes through a collection and returns only the filtered values
 */
export async function readDataset(collection, filter = {}){
  try{
    await db.setCollection(collection);
    const data = await db.findData(filter);
    return data;
  } catch(e){
    console.error(`Could not read from the database: ${e}`);
  }
}

/***
 * @param collection
 * @param field
 * @param filter
 * @return data
 * Goes through a collection and returns a sorted array of a specific field
 */
export async function readDistinctDataset(collection, field, filter = {}){
  try{
    await db.setCollection(collection);
    const data = await db.distinct(field, filter);
    return data;
  } catch(e){
    console.error('Could not read from the database');
    throw e;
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

/**
 * A function to get all our emissions, its filtered by the db
 * @param country is the country that we want, despite name can be code too
 * @returns emissions
 */
async function getEmissionsByCountry(country) {
  try {
    await db.setCollection('emissions');

    // $or is the match any conditions for mongodb
    // ex: https://www.mongodb.com/docs/manual/reference/operator/query/or/

    //country or code
    return await db.findData({
      $or: [
        { code: { $regex: new RegExp(`^${country}$`, 'i') } },
        { country: { $regex: new RegExp(`^${country}$`, 'i') } }
      ]
    });
  } catch(e){
    console.error('Could not read emissions by country from database');
    throw e;
  }
}


/**
 * Get from the db a list of countries
 * and then filter it to only get unique ones
 * @returns An array of unique countries
 */
async function getUniqueCountries() {
  try {
    await db.setCollection('emissions');
    
    const pipeline = [
      {
        $group: {
          // group by code, if not found group by country
          // _id is basically the GROUP BY of mongodb
          // $first mean keep the first instance it appears in each group
          _id: { $ifNull: ['$code', '$country'] },
          code: { $first: '$code' },
          country: { $first: '$country' },
          lat: { $first: '$lat' },
          lng: { $first: '$lng' }
        }
      },
      // ignore id bc 0
      // code, country keep bc 1
      // convert lat and lng to double (number)
      {
        $project: {
          _id: 0,
          code: 1,
          country: 1,
          lat: { $toDouble: '$lat' },
          lng: { $toDouble: '$lng' }
        }
      }
    ];
    
    return await db.aggregateData(pipeline);
  } catch (e) {
    console.error('Could not get unique countries');
    throw e;
  }
}

/**
 * Function that merge the data of emission and endangered_animal together
 * @param country the country we want to match to merge table
 * @returns an array of data created from emission + animal
 */
async function getMergedDataByCountry(country) {
  try {
    await db.setCollection('emissions');
    
    const pipeline = [
      {
        // match country
        $match: {
          // $expr is expression
          // allows for easier coomparaison
          // essentially: match field $country with the country received
          $expr: {
            $eq: [{ $toLower: '$country' }, country.toLowerCase()]
          }
        }
      },
      {
        // lookup is join
        // essentially: for each emission row, 
        // check if matching value(country and year) in endangered_animal
        // create animalData value from it
        $lookup: {
          from: 'endangered_animals',
          let: {
            emissionCountry: { $toLower: '$country' },
            emissionYear: { $toInt: '$year' }
          },
          // this is essentially a subquery
          // only match/keep data if conditions in $and are true
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: [{ $toLower: '$country' }, '$$emissionCountry'] },
                    { $eq: [{ $toInt: '$year' }, '$$emissionYear'] }
                  ]
                }
              }
            }
          ],
          as: 'animalData'
        }
      },
      {
        // $size counts numb of element in retrieved array
        // add it as new field
        $addFields: {
          endangeredRecordCount: { $size: '$animalData' }
        }
      },
      {
        // reformat with project
        $project: {
          _id: 0,
          country: 1,
          year: { $toInt: '$year' },
          emissions: { $toDouble: '$totalEmission'},
          endangeredRecordCount: 1
        }
      },
      { $sort: { year: 1 } }
    ];
    
    return await db.aggregateData(pipeline);
  } catch (e) {
    console.error(e);
    throw e;
  }
}

export const readDB = {
  readDataset, 
  readDistinctDataset,
  getTrends, 
  getEmissionsByCountry,
  getUniqueCountries,
  getMergedDataByCountry
};
export default readDB;
