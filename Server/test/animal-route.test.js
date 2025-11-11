import * as chai from 'chai';
import * as sinon from 'sinon';
import chaiAsPromised from 'chai-as-promised';
import request from 'supertest';

const expect = chai.expect;
chai.use(chaiAsPromised);

import { myHelper } from '../utils/read-db.js';
import app from '../app.js';

// Checks that all the entries are displayed on the root page
describe('GET / ', () => {
  afterEach(() => {
    sinon.restore();
  });

  // Valid data
  it('It should return all the entries in the database', async() => {
    const readDatasetStub = sinon.stub(myHelper, 'readDataset');
    readDatasetStub.resolves(
      [
        {
          '_id': '68ff87c6bfce5041bb9a564f',
          'speciesName': 'Cricetus cricetus',
          'year': '2016',
          'longitude': '17.08332',
          'latitude': '47.91543'
        },
        {
          '_id': '68ff87c6bfce5041bb9a5650',
          'speciesName': 'Gymnobelideus leadbeateri',
          'year': '2016',
          'longitude': '146.11766',
          'latitude': '-37.68009'
        }
      ]
    );
    const response = await request(app).get('/api/endangered_animal');
    expect(response.body).to.deep.equal(
      [
        {
          '_id': '68ff87c6bfce5041bb9a564f',
          'speciesName': 'Cricetus cricetus',
          'year': '2016',
          'longitude': '17.08332',
          'latitude': '47.91543'
        },
        {
          '_id': '68ff87c6bfce5041bb9a5650',
          'speciesName': 'Gymnobelideus leadbeateri',
          'year': '2016',
          'longitude': '146.11766',
          'latitude': '-37.68009'
        }
      ]
    );
    expect(response.statusCode).to.equal(200);
  });

  // Invalid data
  it('It should return status code 500', async() => {
    const readDatasetStub = sinon.stub(myHelper, 'readDataset');
    // Server throws an error: https://sinonjs.org/releases/latest/stubs/
    readDatasetStub.rejects(new Error('Server Error'));
    const response = await request(app).get('/api/endangered_animal');
    expect(response.body).to.deep.equal({
      error: `Server could not load data`
    });
    expect(response.statusCode).to.equal(500);
  });
});

// Checks that all entries related to the year are displayed on the year sub directory
describe('GET / ', () => {
  afterEach(() => {
    sinon.restore();
  });

  // Valid data
  it('It should return all the entries in the database based on the year', async() => {
    const readDatasetStub = sinon.stub(myHelper, 'readDataset');
    readDatasetStub.resolves(
      [
        {
          '_id': '68ff87c6bfce5041bb9a564f',
          'speciesName': 'Cricetus cricetus',
          'year': '2016',
          'longitude': '17.08332',
          'latitude': '47.91543'
        },
        {
          '_id': '68ff87c6bfce5041bb9a5650',
          'speciesName': 'Gymnobelideus leadbeateri',
          'year': '2015',
          'longitude': '146.11766',
          'latitude': '-37.68009'
        }
      ]
    );
    const response = await request(app).get('/api/endangered_animal/year/2016');
    expect(response.body).to.deep.equal(
      [
        {
          '_id': '68ff87c6bfce5041bb9a564f',
          'speciesName': 'Cricetus cricetus',
          'year': '2016',
          'longitude': '17.08332',
          'latitude': '47.91543'
        }
      ]
    );
    expect(response.statusCode).to.equal(200);
  });

  // Invalid data
  it('It should return status code 404', async() => {
    const readDatasetStub = sinon.stub(myHelper, 'readDataset');
    readDatasetStub.resolves(
      [
        {
          '_id': '68ff87c6bfce5041bb9a564f',
          'speciesName': 'Cricetus cricetus',
          'year': '2016',
          'longitude': '17.08332',
          'latitude': '47.91543'
        },
        {
          '_id': '68ff87c6bfce5041bb9a5650',
          'speciesName': 'Gymnobelideus leadbeateri',
          'year': '2015',
          'longitude': '146.11766',
          'latitude': '-37.68009'
        }
      ]
    );
    const response = await request(app).get('/api/endangered_animal/year/2012');
    expect(response.body).to.deep.equal({
      error: 'No data was documented for the selected year'
    });
    expect(response.statusCode).to.equal(404);
  });
});

// Checks that all entries related to the name are displayed on the year sub directory
describe('GET / ', () => {
  afterEach(() => {
    sinon.restore();
  });

  // Valid data
  it('It should return all the entries in the database based on the species name', async() => {
    const readDatasetStub = sinon.stub(myHelper, 'readDataset');
    readDatasetStub.resolves(
      [
        {
          '_id': '68ff87c6bfce5041bb9a564f',
          'speciesName': 'Cricetus cricetus',
          'year': '2016',
          'longitude': '17.08332',
          'latitude': '47.91543'
        },
        {
          '_id': '68ff87c6bfce5041bb9a5650',
          'speciesName': 'Gymnobelideus leadbeateri',
          'year': '2015',
          'longitude': '146.11766',
          'latitude': '-37.68009'
        }
      ]
    );
    const response = await request(app).get('/api/endangered_animal/speciesName/Cricetus cricetus');
    expect(response.body).to.deep.equal(
      [
        {
          '_id': '68ff87c6bfce5041bb9a564f',
          'speciesName': 'Cricetus cricetus',
          'year': '2016',
          'longitude': '17.08332',
          'latitude': '47.91543'
        }
      ]
    );
    expect(response.statusCode).to.equal(200);
  });

  // Invalid data
  it('It should return status code 404', async() => {
    const readDatasetStub = sinon.stub(myHelper, 'readDataset');
    readDatasetStub.resolves(
      [
        {
          '_id': '68ff87c6bfce5041bb9a564f',
          'speciesName': 'Cricetus cricetus',
          'year': '2016',
          'longitude': '17.08332',
          'latitude': '47.91543'
        },
        {
          '_id': '68ff87c6bfce5041bb9a5650',
          'speciesName': 'Gymnobelideus leadbeateri',
          'year': '2015',
          'longitude': '146.11766',
          'latitude': '-37.68009'
        }
      ]
    );
    const response = await request(app).get('/api/endangered_animal/speciesName/Bear');
    expect(response.body).to.deep.equal({
      error: 'No data was documented for the selected animal'
    });
    expect(response.statusCode).to.equal(404);
  });

  
});

describe('GET / ', () => {
  afterEach(() => {
    sinon.restore();
  });

  it('It should return an array with unique years', async () => {
    const readDatasetStub = sinon.stub(myHelper, 'readDataset');
    readDatasetStub.resolves([
      { year: '2016' },
      { year: '2015' },
      { year: '2016' },
      { year: null },
      { year: 'abc' }, 
      { year: '2017' }
    ]);

    const response = await request(app).get('/api/endangered_animal/logYear');
    expect(response.statusCode).to.equal(200);
    expect(response.body).to.deep.equal([0, 2015, 2016, 2017]);
  });

  it('It should return an empty array if dataset is empty', async () => {
    const readDatasetStub = sinon.stub(myHelper, 'readDataset');
    readDatasetStub.resolves([]);

    const response = await request(app).get('/api/endangered_animal/logYear');
    expect(response.statusCode).to.equal(200);
    expect(response.body).to.deep.equal([]);
  });
});