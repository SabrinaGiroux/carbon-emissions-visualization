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


describe('Test Emission Router', ()=>{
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

  //filter by year
  it('Should filter emissions data by year', async () => {
    const results = await request(app).get('/api/emission?year=2002');
    expect(results.status).to.equal(200);
    results.body.forEach(item => {
      expect(item.year).to.equal('2002');
    });
      
  });


  //search emissions data by country
  it('Should get emissions by country ', async () => {
    const results = await request(app).get('/api/emission/France');
    expect(results.status).to.equal(200);

    // check a first one
    expect(results.body).to.be.an('array');
    expect(results.body[0]).to.have.property('country', 'France');
  });

  // check error for country
  it('Should return 404 if country not found', async () => {
    const results = await request(app).get('/api/emission/NotACountry');
    expect(results.status).to.equal(404);
    expect(results.body).to.deep.equal({ error: 'No Country Matching' });
  });

  //search emission data by year
  it('Should get emissions by year ', async () => {
    const results = await request(app).get('/api/emission/year/2013');
    expect(results.body).to.be.an('array');
    expect(results.body[0]).to.have.property('year', '2013');
  });

  // check error for year
  it('Should return 404 if year not found', async () => {
    const results = await request(app).get('/api/emission/year/2026');
    expect(results.status).to.equal(404);
    expect(results.body).to.deep.equal({ error: 'No Year Matching' });
  });
});