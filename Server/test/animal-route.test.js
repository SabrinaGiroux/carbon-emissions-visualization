import * as chai from 'chai';
import * as sinon from 'sinon';
import chaiAsPromised from 'chai-as-promised';
import request from 'supertest';

const expect = chai.expect;
chai.use(chaiAsPromised);

import { readDB } from '../utils/read-db.js';
import app from '../app.js';
import { utils } from 'mocha';
import * as cache from '../utils/cache.js';
import { queryDBData } from '../utils/cache-db.js';

// Checks that all entries related to the year are displayed on the year sub directory
describe('GET /year/:year ', () => {
  beforeEach(() => {
    cache.clearCache();
  });

  afterEach(() => {
    sinon.restore();
  });

  // Valid data
  it('It should return all the entries in the database based on the year', async() => {
    const getDBDataStub = sinon.stub(queryDBData, 'getDBData');
    getDBDataStub.resolves(
      [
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

  // Invalid data
  // it('It should return status code 404', async() => {
  //   const readDatasetStub = sinon.stub(queryDBData, 'getDBData');
  //   readDatasetStub.resolves(
  //     [
  //       {
  //         '_id': '68ff87c6bfce5041bb9a564f',
  //         'speciesName': 'Cricetus cricetus',
  //         'year': '2016',
  //         'longitude': '17.08332',
  //         'latitude': '47.91543'
  //       },
  //       {
  //         '_id': '68ff87c6bfce5041bb9a5650',
  //         'speciesName': 'Gymnobelideus leadbeateri',
  //         'year': '2015',
  //         'longitude': '146.11766',
  //         'latitude': '-37.68009'
  //       }
  //     ]
  //   );
  //   const response = await request(app).get('/api/endangered_animal/year/2012');
  //   expect(response.body).to.deep.equal({
  //     error: 'No data was documented for the selected year'
  //   });
  //   expect(response.statusCode).to.equal(404);
  // });
});

// describe('GET / ', () => {
//   beforeEach(() => {
//     cache.clearCache();
//   });

//   afterEach(() => {
//     sinon.restore();
//   });

//   it('It should return an array with unique years', async () => {
//     const readDatasetStub = sinon.stub(readDB, 'readDataset');
//     readDatasetStub.resolves([
//       { year: '2016' },
//       { year: '2015' },
//       { year: '2016' },
//       { year: null },
//       { year: 'abc' }, 
//       { year: '2017' }
//     ]);

//     const response = await request(app).get('/api/endangered_animal/logYear');
//     expect(response.statusCode).to.equal(200);
//     expect(response.body).to.deep.equal([0, 2015, 2016, 2017]);
//   });

//   it('It should return an empty array if dataset is empty', async () => {
//     const readDatasetStub = sinon.stub(readDB, 'readDataset');
//     readDatasetStub.resolves([]);

//     const response = await request(app).get('/api/endangered_animal/logYear');
//     expect(response.statusCode).to.equal(200);
//     expect(response.body).to.deep.equal([]);
//   });
// });