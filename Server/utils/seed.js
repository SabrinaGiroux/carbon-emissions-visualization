import { processCSV } from './fileloader.js';
import { db } from '../db/db.js'

/***
 * @return endangered_species_data
 * Processes the CSV file and returns a filtered array/json including only the necessary information
 */
export async function filterEndangeredSpeciesData(){
    let endangered_species_data = await processCSV('data/gbif_endangered_wildlife.csv', '\t');
    endangered_species_data = endangered_species_data.
        map(f => ({
            species_name: f.species,
            year: f.year,
            geometry: {
                longitude: f.decimalLongitude,
                latitude: f.decimalLatitude
            }
        }))
    endangered_species_data = endangered_species_data.
        filter(f => 
            f.species_name !== null &&
            f.year !== null &&
            f.geometry.latitude !== null &&
            f.geometry.longitude !== null
        )
    return endangered_species_data;
}

/***
 * @return emission_by_sector_data
 * Processes the CSV file and returns a filtered array/json including only the necessary information
 */
export async function filterCarbonEmissionData(){
    let emission_by_sector_data = await processCSV('data/CO2emissionsbysector(CAIT, 2020).csv');
    emission_by_sector_data = emission_by_sector_data.
        map(f => ({
            country: f.Entity,
            year: f.Year,
            // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors
            total_emission: f['Total including LUCF (per capita) (CAIT)']
        }))
    emission_by_sector_data = emission_by_sector_data.
        filter(f => 
            f.country !== null &&
            f.year !== null &&
            f.total_emission !== null
        )
    return emission_by_sector_data;
}

// console.log(await filterEndangeredSpeciesData());
// console.log(await filterCarbonEmissionData());

/***
 * Populates the db by creating two entities 
 */
async function populateTheDataStore(){
    try{
        await db.connect('DawsonDatabase');
        const emission_by_sector_entries = await db.createMany(await filterCarbonEmissionData);
        const endangered_species_entries = await db.createMany(await filterEndangeredSpeciesData);
        console.log(`[Number of entries] Emission By Sector: ${emission_by_sector_entries}`);
        console.log(`[Number of entries] Endangered Species: ${endangered_species_entries}`);
    }
    catch(e){
        console.error('Could not populate the database');
        console.dir(e);
    }
    finally{
        if(db){
            db.close();
        }
        process.exit();
    }
}

await populateTheDataStore();