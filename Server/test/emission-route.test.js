import express from 'express';
import * as chai from 'chai';
import sinon from 'sinon';
import { describe, beforeEach, afterEach, it } from 'mocha';
import request from 'supertest';
import chaiAsPromised from 'chai-as-promised';
import createEmissionRouter from '../routers/emission.js';
import { readDataset } from '../utils/read-db.js';

chai.use(chaiAsPromised);
const {expect} = chai;


describe.skip('Test Emission Router', ()=>{
  let app;

  beforeEach(async () => {

    app = express();
    app.use('/api/emission', createEmissionRouter(readDataset));
  });

  afterEach(() => {
    // restore stub
    sinon.restore();
  });

  //fetch from db emissions
  it('Should get all emissions', async ()=>{
    const results = await request(app).get('/api/emission');
    expect(results.status).to.equal(200);
    expect(results.body).to.be.an('array');
  });

  // filter by country
  it('Should filter emissions data by country', async() =>{
    const results = await request(app).get('/api/emission?country=Canada');
    expect(results.status).to.equal(200);
    results.body.forEach(item => {
      expect(item.country).to.equal('Canada');
    });
   
  });

  //search emissions data by country
  it('Should get emissions by country ', async () => {
    const results = await request(app).get('/api/emission/France');
    expect(results.status).to.equal(200);

    results.body.forEach(item => {
      expect(item.country).to.equal('France');
    });
  });

  // check error for country
  it('Should return 404 if country not found', async () => {
    const results = await request(app).get('/api/emission/NotACountry');
    expect(results.status).to.equal(404);
    expect(results.body).to.deep.equal({ error: 'No Country Matching' });
  });

});