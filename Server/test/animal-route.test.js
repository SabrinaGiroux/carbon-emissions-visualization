import * as chai from 'chai';
import * as sinon from 'sinon';
import chaiAsPromised from 'chai-as-promised';
import request from 'supertest';

const expect = chai.expect;
chai.use(chaiAsPromised);

import { readDB } from '../utils/read-db.js';
import app from '../app.js';
import * as cache from '../utils/cache.js';
import { queryDBData } from '../utils/cache-db.js';

/***
 * Unit test that validates the behaviour of the application based on the values returned
 * Uses hard coded returned values to verify that the correct responses are sent to the client
 */

describe('GET /year/:year ', () => {
  beforeEach(() => {
    cache.clearCache();
  });

  afterEach(() => {
    sinon.restore();
  });

  it('It should return all the entries in the database based on the year', async() => {
    const data = [
      {
        "_id": "691e05de562f122ed644d027",
        "speciesName": "Eubalaena glacialis",
        "year": "2016",
        "longitude": "-81.1875",
        "latitude": "29.6525",
        "individualCount": "2",
        "country": "United States of America (the)"
      },
      {
        "_id": "691e05de562f122ed644d4e5",
        "speciesName": "Eubalaena glacialis",
        "year": "1992",
        "longitude": "-66.594",
        "latitude": "44.566",
        "individualCount": "1",
        "country": "Canada"
      }
    ];
    sinon.stub(queryDBData, 'getDBData').resolves(
      [
        {
          "_id": "691e05de562f122ed644d027",
          "speciesName": "Eubalaena glacialis",
          "year": "2016",
          "longitude": "-81.1875",
          "latitude": "29.6525",
          "individualCount": "2",
          "country": "United States of America (the)"
        }
      ]
    );
    const response = await request(app).get('/api/endangered_animal/year/2016');
    expect(response.body).to.deep.equal(
      [
        {
          "_id": "691e05de562f122ed644d027",
          "speciesName": "Eubalaena glacialis",
          "year": "2016",
          "longitude": "-81.1875",
          "latitude": "29.6525",
          "individualCount": "2",
          "country": "United States of America (the)"
        }
      ]
    );
    expect(response.statusCode).to.equal(200);
  });

  it('It should return status code 404', async() => {
    sinon.stub(queryDBData, 'getDBData').resolves([]);
    const response = await request(app).get('/api/endangered_animal/year/2012');
    expect(response.body).to.deep.equal({
      error: 'No data was documented for the selected year'
    });
    expect(response.statusCode).to.equal(404);
  });
});

describe('GET /logYear ', () => {
  beforeEach(() => {
    cache.clearCache();
  });

  afterEach(() => {
    sinon.restore();
  });

  it('It should return an array with unique years', async () => {
    const data = [
      {
        "_id": "691e05de562f122ed644d027",
        "speciesName": "Eubalaena glacialis",
        "year": "2016",
        "longitude": "-81.1875",
        "latitude": "29.6525",
        "individualCount": "2",
        "country": "United States of America (the)"
      },
      {
        "_id": "691e05de562f122ed644d4e5",
        "speciesName": "Eubalaena glacialis",
        "year": "1992",
        "longitude": "-66.594",
        "latitude": "44.566",
        "individualCount": "1",
        "country": "Canada"
      }
    ];
    const readDatasetStub = sinon.stub(readDB, 'readDistinctDataset');
    readDatasetStub.resolves(['1992', '2016' ]);

    const response = await request(app).get('/api/endangered_animal/logYear');
    expect(response.statusCode).to.equal(200);
    expect(response.body).to.deep.equal(['1992', '2016']);
  });

  it('It should return an empty array if dataset is empty', async () => {
    const readDatasetStub = sinon.stub(readDB, 'readDistinctDataset');
    readDatasetStub.resolves([]);

    const response = await request(app).get('/api/endangered_animal/logYear');
    expect(response.statusCode).to.equal(404);
    expect(response.body).to.deep.equal({
      error: 'Invalid route'
    });
  });
});