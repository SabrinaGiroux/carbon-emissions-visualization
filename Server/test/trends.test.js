import * as chai from 'chai';
const expect = chai.expect;
import app from '../app.js';
import request from 'supertest';
import { readDataset } from '../utils/read-db.js';
import sinon from 'sinon'

describe('Trends Route Testing', () => {

  beforeEach(()=>{
    const dbStub = sinon.stub(readDataset);
    dbStub.resolves([
      {'trendId': 1, 'country': 'france', 'year': 1999, 'emissionChange': '17', 
        'animalChange': '-23', 'correlation': 0.5},
      {'trendId': 2, 'country': 'canada', 'year': 2005, 'emissionChange': '30', 
        'animalChange': '1', 'correlation': 0.02},
      {'trendId': 3, 'country': 'usa', 'year': 2012, 'emissionChange': '10', 
        'animalChange': '-10', 'correlation': 0.4},
    ]);
  });

  describe('GET /api/trends/', () => {

    it('should return all trends in the db', async() => {
      const response = await request(app).get('/api/trends');
      expect(response.body[0]).to.deep.equal(
        [{'trendId': 1, 'country': 'france', 'year': 1999, 'emissionChange': '17', 
          'animalChange': '-23', 'correlation': 0.5}]
      );
      expect(response.statusCode).to.equal(200);
    });

  });

  describe('GET /api/trends?country=canada', () => {
    it('should return all trends in canada', async () => {

    });
  });
});
