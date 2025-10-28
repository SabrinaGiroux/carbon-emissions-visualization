import { read } from 'fs';
import { db } from '../db/db.js';

/***
 * @param collection
 * @return data
 * Returns all the entries from the collection in the database
 */
export async function readDataset(collection){
  try{
    await db.connect('WebDevProject');
    await db.setCollection(collection);
    const data = await db.readAll();
    await db.close();
    return data;
  } catch(e){
    console.error('Could not read from the database');
    console.dir(e);
  }
}

// for the emission test
export const emissionReadStub = { readDataset };
export default emissionReadStub;

