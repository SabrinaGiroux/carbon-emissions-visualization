import fs from 'node:fs/promises';


/**
 * Function that processes a CSV file 
 * @param {string} separator 
 * @param {string} filePath 
 * @returns {Promise{Object[]}} 
 */
export async function processCSV(filePath, separator = ','){
  const content = await fs.readFile(filePath, 'utf8');

  if (filePath.split('.')[1] !== 'csv'){
    throw Error('Data was not properly formatted as a csv file!');
  }
  
  const lines = content.split('\n');

  const headers = lines[0].split(separator);

  // Create data array by adding an object for each line
  const dataArray = lines.map((line)=>{
    const values = line.split(separator);
    
    // Create object by mapping header to value
    const obj = {};
    headers.map((header, index)=>{
      obj[header.trim()] = values[index]?.trim() ?? 'null';
    });

    return obj;
  } 
  );

  return dataArray;
}
