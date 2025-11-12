import * as chai from 'chai';
const expect = chai.expect;
import app from '../app.js';
import request from 'supertest';
import { myHelper } from '../utils/read-db.js';
import sinon from 'sinon';

describe('Trends Route Testing', () => {

  beforeEach(()=>{
    const dbStub = sinon.stub(myHelper, 'readDataset');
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
    it.skip('should return all trends in the db', async() => {
      const response = await request(app).get('/api/trends');
      expect(response.body[0]).to.deep.equal(
        [
          {'trendId': 1, 'country': 'france', 'year': 1999, 'emissionChange': '17', 
            'animalChange': '-23', 'correlation': 0.5},
          {'trendId': 2, 'country': 'canada', 'year': 2005, 'emissionChange': '30', 
            'animalChange': '1', 'correlation': 0.02},
          {'trendId': 3, 'country': 'usa', 'year': 2012, 'emissionChange': '10', 
            'animalChange': '-10', 'correlation': 0.4}
        ]
      );
      expect(response.statusCode).to.equal(200);
    });
  });

  describe('GET /api/trends?country=', () => {
    it.skip('should return all trends in canada', async () => {
      const response = await request(app).get('/api/trends?country=canada');
      expect(response.body[0]).to.deep.equal(
        [{'trendId': 54, 'country': 'canada', 'year': 1996, 'emissionChange': '-43', 
          'animalChange': '53', 'correlation': 0.8}]);
        
      expect(response.statusCode).to.equal(200);
      
    });

    it.skip('should return a 404 error due to wrong input', async () => {
      const response = await request(app).get('/api/trends?country=bladfsdf');
      expect(response.body[0]).to.deep.equal('could not find data for country: bladfsdf');
        
      expect(response.statusCode).to.equal(404);
      
    });
  });

  describe('GET /api/trends/summary', () => {
    it.skip('should return a summary of trends as json', async() => {
      const response = await request(app).get('/api/trends/summary');
      expect(response.body[0]).to.deep.equal(
        [{'country': 'canada', 'overallEmission': 'increase', 
          'overallEndangeredAnimals:': 'decrease'},
        {'country': 'austria', 'overallEmission': 'increase', 
          'overallEndangeredAnimals:': 'decrease'},]
      );
      expect(response.statusCode).to.equal(200);
    });
  });

  describe('GET /api/trends/:minYear/:maxYear', () => {
    it.skip('should return all trends within min and max year', async() => {
      const response = await request(app).get('/api/trends/1999/2006');
      expect(response.body[0]).to.deep.equal(
        {'trendId': 1, 'country': 'france', 'year': 1999, 'emissionChange': '17', 
          'animalChange': '-23', 'correlation': 0.5},
        {'trendId': 2, 'country': 'canada', 'year': 2005, 'emissionChange': '30', 
          'animalChange': '1', 'correlation': 0.02},
      );
      expect(response.statusCode).to.equal(200);
    });

    it.skip('should throw error due to invalid input', async() => {
      const response = await request(app).get('/api/trends/2203223/049345');
      expect(response.body[0]).to.deep.equal('please enter the correct years');
      expect(response.statusCode).to.equal(400);
    });
  });

  describe('GET /api/trend/:speciesName', () => {
    it.skip('should return a list of data about an animal', async() => {
      const response = await request(app).get('/api/trends/Eubalaena%20glacialis');
      expect(response.statusCode).to.equal(200);
      expect(response.body[0]).to.deep.equal(
        {
          'country':'Canada',
          'year':'1996',
          'emission':'3',
          'wildlife': '10',
          'animalName': 'Eubalaena glacialis'
        }
      );
    });
  });
});
