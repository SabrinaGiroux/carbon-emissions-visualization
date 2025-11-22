// eslint-disable-next-line no-unused-vars
import { read } from 'fs';
import { db } from '../db/db.js';
// import { getDBData } from '../utils/cache-db.js';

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
 * Goes through a collection and returns a sorted array of a specific field - cached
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
 * @param filter contains optional fields country and species
 * @returns trendsData
 */
async function getTrends(filter){

  await db.setCollection('emissions');

  const pipeline = [
    {
      $lookup: {
        from: 'endangered_animals',
        let: { emissionCountry: '$country', emissionYear: '$year' },
        pipeline: [
          {
            // Returns rows from the foreign collection (animal counts)
            $match: {
              $expr: {
                // $and makes sure both equality checks are true
                $and: [
                  { $eq: [{ $toLower: '$country' }, { $toLower: '$$emissionCountry' }] },
                  { $eq: [{ $toInt: '$year' }, { $toInt: '$$emissionYear' }] },
                  // If not null, filter the data so that filter.species is equal to speciesName
                  filter.species ? {
                    $eq: [
                      { $toLower: '$speciesName' },
                      filter.species
                    ]
                  } : true
                ]
                
              }
            }
          }
        ],
        as: 'trendsData'
      }
    },
    {
      // code for adding field copied from hoang
      $addFields: {
        wildlife: {  $sum: {
          // Map is used to sum up all individual counts
          $map: {
            input: '$trendsData',
            as: 'd',
            in: { 
              $convert: { input: '$$d.individualCount', to: 'int', onError: 0, onNull: 0 } 
            }
          }
        } }
      }
    },
    {
      // Project the desired fields
      $project: {
        _id: 0,
        country: 1,
        year: 1,
        emission: '$totalEmission',
        wildlife: 1,
        animalName: '$trendsData.animalName'
      }
      
    },
    {
      $sort: { year: 1 } 
    }
    
  ];

  // Optionally add a $match at the start to filter by country
  if (filter.country){
    pipeline.push( 
      {
        $match: {
          $expr: {
            $eq: [{ $toLower: '$country' }, filter.country.toLowerCase()]
          }
        }
      },
    );
  }

  return db.aggregateData(pipeline);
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
