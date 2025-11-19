// Create a new Map object
const cache = new Map();

/***
 * @param key
 * @param value
 * @param ttl
 * Stores the data in the cache for a set amount of time
 */
export function set(key, value, ttl){
  const expiryTime = Date.now() + ttl;
  cache.set(key, { value, expiryTime });
  setTimeout(() => {
    cache.delete(key);
  }, ttl);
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

  // Checks if expired
  if (Date.now() > entry.expiryTime) {
    cache.delete(key);
    return null;
  }

  return entry.value;
}

// Created for testing purposes
export function clearCache(){
  cache.clear();
}