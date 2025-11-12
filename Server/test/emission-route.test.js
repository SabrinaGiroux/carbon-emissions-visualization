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

  //filter by year
  it('Should filter emissions data by year', async () => {
    const results = await request(app).get('/api/emission?year=2002');
    expect(results.status).to.equal(200);
    results.body.forEach(item => {
      expect(item.year).to.equal('2002');
    });
      
  });

  // check country years are fetched
  it('Should get all years in the entries a country has', async () => {
    const results = await request(app).get('/api/emission/CAnaDa/years');
    const expectedYears = ['1990', '1991', '1992', '1993', '1994', '1995', '1996', '1997', '1998',
      '1999', '2000', '2001', '2002', '2003', '2004', '2005', '2006', '2007', '2008', '2009', 
      '2010', '2011', '2012', '2013', '2014', '2015', '2016'];
    expect(results.status).to.equal(200);
    expect(results.body).to.deep.equal(expectedYears);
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

  //search emission data by year
  it('Should get emissions by year ', async () => {
    const results = await request(app).get('/api/emission/year/2013');
    results.body.forEach(item => {
      expect(item.year).to.equal('2013');
    });
  });

  // check error for year
  it('Should return 404 if year not found', async () => {
    const results = await request(app).get('/api/emission/year/2026');
    expect(results.status).to.equal(404);
    expect(results.body).to.deep.equal({ error: 'No Year Matching' });
  });
});