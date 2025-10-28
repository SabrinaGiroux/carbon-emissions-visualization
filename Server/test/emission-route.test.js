import express from 'express';
import * as chai from 'chai';
import sinon from 'sinon';
import { describe, beforeEach, afterEach, it } from 'mocha';
import request from 'supertest';
import chaiAsPromised from 'chai-as-promised';
import emissionRouter from '../routers/emission.js';
import { emissionReadStub } from '../utils/read-db.js';

chai.use(chaiAsPromised);
const {expect} = chai;


describe('Test Emission Router', ()=>{
  let app;
  const dbMockEmissions = [
    { country: 'Canada', year: 1990, totalEmission: 2.91 },
    { country: 'Mexico', year: 2002, totalEmission: 408.32 },
    { country: 'France', year: 2006, totalEmission: 307.75 },
    { country: 'Belarus', year: 2013, totalEmission: 57.2 }
  ];

  beforeEach(async () => {
    // prep the stub
    sinon.stub(emissionReadStub, 'readDataset').resolves(dbMockEmissions);
  
    app = express();
    app.use('/api/emission', emissionRouter);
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
});