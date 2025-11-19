import { processCSV } from './fileloader.js';
import { db } from '../db/db.js';
import { getName } from 'country-list';

/***
 * @return endangeredSpeciesData
 * Processes the CSV file and returns a filtered array/json including only the necessary information
 */
export async function filterEndangeredSpeciesData() {
  let endangeredSpeciesData = await processCSV('Server/data/gbif_endangered_wildlife.csv', '\t');
  endangeredSpeciesData = endangeredSpeciesData.
    map(f => ({
      speciesName: f.species,
      year: f.year,
      longitude: f.decimalLongitude,
      latitude: f.decimalLatitude,
      individualCount: f.individualCount,
      country: getName(f.countryCode || ' ')
    }));
  endangeredSpeciesData = endangeredSpeciesData.
    filter(f =>
      f.speciesName !== null &&
      f.year !== null &&
      f.latitude !== null &&
      f.longitude !== null &&
      f.individualCount !== null &&
      f.country !== null
    ).
    slice(1);
  return endangeredSpeciesData;
}

/***
 * @return emissionBySectorData
 * Processes the CSV file and returns a filtered array/json including only the necessary information
 */
export async function filterCarbonEmissionData() {
  let emissionBySectorData = await processCSV('Server/data/emissions_modified.csv');
  emissionBySectorData = emissionBySectorData.
    map(f => ({
      country: getName(f.country_code || f.Entity),
      year: f.Year,
      totalEmission: f['Total including LUCF (per capita) (CAIT)'],
      code: f.country_code,
      lat: f.latitude,
      lng: f.longitude,
    }));
  emissionBySectorData = emissionBySectorData.
    filter(f =>
      f.country !== null &&
      f.year !== null &&
      f.totalEmission !== null &&
      f.code !== null &&
      f.lat !== null &&
      f.lng !== null
    ).
    slice(1);
  return emissionBySectorData;
}

/***
 * Populates the db by creating two entities 
 */
export async function populateTheDataStore() {
  try {
    await db.connect('WebDevProject');
    console.log('Connected to the database');

    await db.setCollection('emissions');
    await db.createMany(await filterCarbonEmissionData());
    console.log('Populate the emissions table');

    await db.setCollection('endangered_animals');
    await db.createMany(await filterEndangeredSpeciesData());
    console.log('Populate the endangered_species table');
  } catch (e) {
    console.error('Could not populate the database');
    console.dir(e);
  } finally {
    if (db) {
      db.close();
    }
    process.exit();
  }
}

export const seed = {
  filterEndangeredSpeciesData, 
  filterCarbonEmissionData, 
  populateTheDataStore};
export default seed;