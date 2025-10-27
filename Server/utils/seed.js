import { processCSV } from './fileloader.js';
import { db } from '../db/db.js'

/***
 * @return endangered_species_data
 * Processes the CSV file and returns a filtered array/json including only the necessary information
 */
export async function filterEndangeredSpeciesData(){
    let endangered_species_data = await processCSV('Server/data/gbif_endangered_wildlife.csv', '\t');
    endangered_species_data = endangered_species_data.
        map(f => ({
            species_name: f.species,
            year: f.year,
            longitude: f.decimalLongitude,
            latitude: f.decimalLatitude
        }))
    endangered_species_data = endangered_species_data.
        filter(f => 
            f.species_name !== null &&
            f.year !== null &&
            f.latitude !== null &&
            f.longitude !== null
        )
        .slice(1);
    return JSON.stringify(endangered_species_data);
}

/***
 * @return emission_by_sector_data
 * Processes the CSV file and returns a filtered array/json including only the necessary information
 */
export async function filterCarbonEmissionData(){
    let emission_by_sector_data = await processCSV('Server/data/CO2emissionsbysector(CAIT, 2020).csv');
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
        .slice(1);
    return JSON.stringify(emission_by_sector_data);
}

console.log(await filterEndangeredSpeciesData());
console.log(await filterCarbonEmissionData());

/***
 * Populates the db by creating two entities 
 */
async function populateTheDataStore(){
    try{
        await db.connect('WebDevProject');
        console.log('Connected to the database');

        await db.setCollection('emissions');
        await db.createMany(await filterCarbonEmissionData);
        console.log('Populate the emissions table');

        await db.setCollection('endangered_animals');
        await db.createMany(await filterEndangeredSpeciesData);
        console.log('Populate the endangered_species table');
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