// eslint-disable-next-line no-unused-vars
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
  // eslint-disable-next-line no-unused-vars
  } catch(e){
    console.error('Could not read from the database');
  }
}

export const myHelper = {readDataset};
export default myHelper;
