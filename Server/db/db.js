
import { MongoClient, ServerApiVersion } from 'mongodb';
import process from 'node:process';

try {
  process.loadEnvFile();
} catch {
  console.error('Error: Could not load .env file');
}
const dbUrl = process.env.ATLAS_URI;

let instance = null;

class DB {
  constructor() {
    //instance is the singleton, defined in outer scope
    if (!instance) {
      instance = this;
      this.mongoClient = null;
      this.db = null;
      this.collection = null;
    }
    return instance;
  }

  //Only connect to database if not already connected
  async connect(dbName) {
    if (instance.db){
      return;
    }
    this.mongoClient = new MongoClient(dbUrl, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: false,
        deprecationErrors: true,
      }
    });

    await instance.mongoClient.connect();
    instance.db = await instance.mongoClient.db(dbName);

    // Send a ping to confirm a successful connection
    await instance.mongoClient.db(dbName).command({ ping: 1 });
    console.log('Successfully connected to MongoDB database ' + dbName);

  }

  //set the collection desired
  async setCollection(collectionName) {
    instance.collection = await instance.db.collection(collectionName);
  }
  //close the connection when gracefully shutting down
  async close() {
    await instance.mongoClient.close();
    this.db = null;
    this.collection = null;
  }
  //your additional queries here

  // helper method to check if we have valid collection
  helperCheckTargetCollection(){
    if (!this.collection) {
      throw new Error('No collection found');
    }
  }

  // get everything from the db
  // dont use this method in the API route, it needs to be filtered
  async readAll() {
    this.helperCheckTargetCollection();

    return instance.collection.find().toArray();
  }

  /**
   * Find the data based on filter
   * @param {*} filter 
   * @returns an array of filtered information
   */
  async findData(filter = {}){
    this.helperCheckTargetCollection();
    return await this.collection.find(filter).toArray();
  }


  /**
   * Aggregate a database, just in case the find() wasn't enough
   * ex: https://www.w3schools.com/mongodb/mongodb_aggregations_intro.php 
   * @param {*} pipeline 
   * @returns an array of information
   */
  async aggregateData(pipeline = []) {
    this.helperCheckTargetCollection();
    return this.collection.aggregate(pipeline).toArray();
  }

  /**
   * Goes through a collection and returns an array of a specific field
   * @param {*} field 
   * @param {*} filter 
   * @returns 
   */
  async distinct(field, filter = {}){
    this.helperCheckTargetCollection();
    const r = await this.collection.distinct(field, filter);
    return r.sort();
  }

  /**
   *  Insert into the database a data
   *  @param data single information that we wish to insert into our database
  */
  async create(data) {
    this.helperCheckTargetCollection();
    return instance.collection.insertOne(data);
  }
  
  /**
   *  Insert into the database many datas
   *  @param datas an array of information
  */
  async createMany(datas) {
    this.helperCheckTargetCollection();
    return await this.collection.insertMany(datas);
  }


  /**
   *  update the value of an object in the database
   *  @param filter the key of the object
   *  @param update the value associated with the key we want to update
  */
  async update(filter, update) {
    this.helperCheckTargetCollection();
    return await this.collection.updateOne(filter, { $set: update });
  }

  /**
   *  update the value of multiple objects matching the criteria in the database
   *  @param filter the key of the object we want to update
   *  @param update the value associated with the key we want to update
  */
  async updateMany(filter, update) {
    this.helperCheckTargetCollection();
    return await this.collection.updateMany(filter, { $set: update });
  }


  /**
   * Delete one object in the database matching the criteria
   * @param filter the criteria that need to be match for the db to delete it
   */
  async delete(filter) {
    this.helperCheckTargetCollection();
    return await this.collection.deleteOne(filter);
  }

  /**
   * Delete many objects in the database matching the criteria
   * @param filter the criteria that need to be match for the db to delete it
   */
  async deleteMany(filter) {
    this.helperCheckTargetCollection();
    return await this.collection.deleteMany(filter);
  }



}

export const db = new DB();
