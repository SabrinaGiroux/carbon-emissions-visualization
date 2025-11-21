import express from 'express';
import * as chai from 'chai';
import sinon from 'sinon';
import { describe, beforeEach, afterEach, it } from 'mocha';
import request from 'supertest';
import chaiAsPromised from 'chai-as-promised';
import createEmissionChartsRouter from '../routers/emission_animal.js';
import { readDB } from '../utils/read-db.js';

chai.use(chaiAsPromised);
const { expect } = chai;

describe('Test Emission Charts Router', () => {
  let app;

  beforeEach(() => {
    app = express();
    app.use('/api/charts', createEmissionChartsRouter());
  });

  afterEach(() => {
    sinon.restore();
  });

  it('Should return data for a valid country', async () => {
    sinon.stub(readDB, 'getMergedDataByCountry').resolves(
      [
        { country: 'Canada', year: 1991, emissions: 17.6549894223529, endangeredRecordCount: 12},
        { country: 'Canada', year: 1992, emissions: 17.90426587301587, endangeredRecordCount: 16 }
      ]
    );

    const res = await request(app).get('/api/charts/matching_data/Canada');

    expect(res.status).to.equal(200);
    expect(res.body).to.be.an('array');
    expect(res.body.length).to.equal(2);
    expect(res.body[0]).to.have.property('country', 'Canada');
    expect(res.body[0]).to.have.property('year', 1991);
    expect(res.body[0]).to.have.property('emissions', 17.6549894223529);
    expect(res.body[0]).to.have.property('endangeredRecordCount', 12);
  });


  it('Should return 404 error if no data is found', async () => {
    sinon.stub(readDB, 'getMergedDataByCountry').resolves([]);

    const res = await request(app).get('/api/charts/matching_data/NotAcountry');

    expect(res.status).to.equal(404);
    expect(res.body).to.deep.equal({ error: 'No Data Merged' });
  });

});
