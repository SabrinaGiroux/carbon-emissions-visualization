import express from 'express';
import * as chai from 'chai';
import sinon from 'sinon';
import { describe, beforeEach, afterEach, it } from 'mocha';
import request from 'supertest';
import chaiAsPromised from 'chai-as-promised';
import createEmissionRouter from '../routers/emission.js';
import { readDB  } from '../utils/read-db.js';

chai.use(chaiAsPromised);
const {expect} = chai;


describe('Test Emission Router', ()=>{
  let app;

  beforeEach(async () => {

    app = express();
    app.use('/api/emission', createEmissionRouter());
  });

  afterEach(() => {
    // restore stub
    sinon.restore();
  });

  //fetch from db emissions
  it('Should get all emissions', async ()=>{
    sinon.stub(readDB, 'readDataset').resolves([
      { country: 'Afghanistan', year: '1990', totalEmission: '0.23445053174347408' }
    ]);

    const results = await request(app).get('/api/emission');
    expect(results.status).to.equal(200);
    expect(results.body).to.be.an('array');
    expect(results.body.length).to.equal(1);
  });

  // filter by country
  it('Should filter emissions data by country', async() =>{
    sinon.stub(readDB, 'getEmissionsByCountry').resolves([
      { country: 'Afghanistan', year: '1990', totalEmission: '0.23445053174347408' }
    ]);

    const results = await request(app).get('/api/emission?country=Afghanistan');
    expect(results.status).to.equal(200);
    results.body.forEach(item => {
      expect(item.country).to.equal('Afghanistan');
    });
   
  });

  //search emissions data by country
  it('Should get emissions by country ', async () => {
    sinon.stub(readDB, 'getEmissionsByCountry').resolves([
      { country: 'Afghanistan', year: '1990', totalEmission: '0.23445053174347408' }
    ]);

    const results = await request(app).get('/api/emission/Afghanistan');
    expect(results.status).to.equal(200);

    results.body.forEach(item => {
      expect(item.country).to.equal('Afghanistan');
    });
  });

  // check error for country
  it('Should return 404 if country not found', async () => {
    sinon.stub(readDB, 'getEmissionsByCountry').resolves([]);

    const results = await request(app).get('/api/emission/NotACountry');
    expect(results.status).to.equal(404);
    expect(results.body).to.deep.equal({ error: 'No Country Matching' });
  });

});