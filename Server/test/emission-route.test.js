import express from 'express';
import * as chai from 'chai';
import sinon from 'sinon';
import { describe, beforeEach, afterEach, it } from 'mocha';
import request from 'supertest';
import chaiAsPromised from 'chai-as-promised';
import createEmissionRouter from '../routers/emission.js';

chai.use(chaiAsPromised);
const {expect} = chai;


describe('Test Emission Router', ()=>{
  let app;
  const dbMockEmissions = [
    { country: 'Canada', year: '1990', totalEmission: 2.91 },
    { country: 'Mexico', year: '2002', totalEmission: 408.32 },
    { country: 'France', year: '2002', totalEmission: 307.75 },
    { country: 'Belarus', year: '2013', totalEmission: 57.2 }
  ];

  beforeEach(async () => {
    // prep the stub
    const mockReadEmissions = sinon.stub().resolves(dbMockEmissions);
  
    app = express();
    app.use('/api/emission', createEmissionRouter(mockReadEmissions));
  });

  afterEach(() => {
    // restore stub
    sinon.restore();
  });

  //fetch from db emissions
  it('Should get all emissions', async ()=>{
    const results = await request(app).get('/api/emission');
    expect(results.status).to.equal(200);
    expect(results.body).to.deep.equal(dbMockEmissions);
  });

  // filter by country
  it('Should filter emissions data by country', async() =>{
    const results = await request(app).get('/api/emission?country=Canada');
    expect(results.status).to.equal(200);
    expect(results.body).to.deep.equal([{ country: 'Canada', year: '1990', totalEmission: 2.91 }]);
  });

  //filter by year
  it('Should filter emissions data by year', async () => {
    const results = await request(app).get('/api/emission?year=2002');
    expect(results.status).to.equal(200);
    expect(results.body).to.deep.equal(
      [{ country: 'Mexico', year: '2002', totalEmission: 408.32 }, 
        { country: 'France', year: '2002', totalEmission: 307.75 }]);
  });


  //search emissions data by country
  it('Should get emissions by country ', async () => {
    const results = await request(app).get('/api/emission/France');
    expect(results.status).to.equal(200);
    // eslint-disable-next-line max-len
    expect(results.body).to.deep.equal([{ country: 'France', year: '2002', totalEmission: 307.75 }]);
  });

  // check error for country
  it('Should return 404 if country not found', async () => {
    const results = await request(app).get('/api/emission/Italy');
    expect(results.status).to.equal(404);
    expect(results.body).to.deep.equal({ error: 'No Country Matching' });
  });

  //search emission data by year
  it('Should get emissions by year ', async () => {
    const results = await request(app).get('/api/emission/year/2013');
    expect(results.status).to.equal(200);
    expect(results.body).to.deep.equal([{ country: 'Belarus', year: '2013', totalEmission: 57.2 }]);
  });

  // check error for year
  it('Should return 404 if year not found', async () => {
    const results = await request(app).get('/api/emission/year/2026');
    expect(results.status).to.equal(404);
    expect(results.body).to.deep.equal({ error: 'No Year Matching' });
  });
});