import * as chai from 'chai';
import * as sinon from 'sinon';
import chaiAsPromised from 'chai-as-promised';
import request from 'supertest';

const expect = chai.expect;
chai.use(chaiAsPromised);

import { myHelper } from '../utils/read-db.js';
import app from '../app.js';

describe('GET / ', () => {
  afterEach(() => {
    sinon.restore();
  });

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

  it('It should return status code 500', async() => {
    const readDatasetStub = sinon.stub(myHelper, 'readDataset');
    // https://sinonjs.org/releases/latest/stubs/
    readDatasetStub.rejects(new Error('Server Error'));
    const response = await request(app).get('/api/endangered_animal');
    expect(response.statusCode).to.equal(500);
  });
});