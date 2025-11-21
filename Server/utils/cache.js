// Create a new Map object
const cache = new Map();

/***
 * @param key
 * @param value
 * Stores the data in the cache
 */
export function set(key, value){
  cache.set(key, value);
}

/***
 * @param key
 * @return entry.value
 * Return the data in the cache
 */
export function get(key){
  const entry = cache.get(key);

  if(!entry){
    return null;
  }

  return entry;
}

// Created for testing purposes
export function clearCache(){
  cache.clear();
}