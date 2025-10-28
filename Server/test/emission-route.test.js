import express from 'express';
import chai from 'chai';
import sinon from 'sinon';
import { describe, beforeEach, afterEach } from 'mocha';
import request from 'supertest';
import emissionRouter from '../routers/emission.js';
import * as db from '../utils/read-db.js';

const expect  = chai.expect;

describe('Testing Emission Router', ()=>{
  let app;
  const dbMockEmissions = [
    { country: 'Canada', year: 1990, totalEmission: 2.91 },
    { country: 'Mexico', year: 2002, totalEmission: 408.32 },
    { country: 'France', year: 2006, totalEmission: 307.75 },
    { country: 'Belarus', year: 2013, totalEmission: 57.2 }
  ];

  beforeEach(async () => {
    // prep the stub
    sinon.stub(db, 'readDataset').resolves(dbMockEmissions);
  
    const emissions = await db.readDataset('emissions');
    app = express();
    app.use('/api/emission', emissionRouter(emissions));
  });

  afterEach(() => {
    // restore stub
    sinon.restore();
  });
});