import { processCSV } from './fileloader.js';

async function filterEndangeredSpeciesData(){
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

console.log(await filterEndangeredSpeciesData());