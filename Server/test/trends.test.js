import * as chai from 'chai';
const expect = chai.expect;
import app from '../app.js';
import request from 'supertest';
import { readDB } from '../utils/read-db.js';
import sinon from 'sinon';

describe('Trends Route Testing', () => {

  beforeEach(()=>{
    const dbStub = sinon.stub(readDB, 'getTrends');
    dbStub.resolves([
      {'country': 'Canada', 'year': 1990, 'emission': '15.675', 'wildlife': '3',
        'animalName': 'Hamster'},
      {'country': 'France', 'year': 2006, 'emission': '10.0', 'wildlife': '23',
        'animalName': 'Whale'},
      {'country': 'Brazil', 'year': 2015, 'emission': '18.432', 'wildlife': '107',
        'animalName': 'Dog'},
    ]);
  });

  afterEach(() => {
    sinon.restore();
  });

  describe('GET /api/trends/', () => {
    it('should return all trends in the db', async() => {
      const response = await request(app).get('/api/trends/');
      expect(response.body).to.deep.equal(
        [
          {'country': 'Canada', 'year': 1990, 'emission': '15.675', 'wildlife': '3',
            'animalName': 'Hamster'},
          {'country': 'France', 'year': 2006, 'emission': '10.0', 'wildlife': '23',
            'animalName': 'Whale'},
          {'country': 'Brazil', 'year': 2015, 'emission': '18.432', 'wildlife': '107',
            'animalName': 'Dog'},
        ]
      );
      expect(response.statusCode).to.equal(200);
    });
  });

  describe('GET /api/trends?country=', () => {
    it('should return all trends in canada', async () => {
      const response = await request(app).get('/api/trends?country=Canada');
      expect(response.body[0]).to.deep.equal(
        {'country': 'Canada', 'year': 1990, 'emission': '15.675', 'wildlife': '3',
          'animalName': 'Hamster'});
        
      expect(response.statusCode).to.equal(200);
      
    });

    it('should return an empty error due to wrong input', async () => {
      const response = await request(app).get('/api/trends?country=bladfsdf');
      expect(response.body).to.deep.equal([]);
        
      expect(response.statusCode).to.equal(200);
      
    });
  });

  describe('GET /api/trends/summary', () => {
    it('should return a summary of trends as json', async() => {
      const response = await request(app).get('/api/trends/summary');
      expect(response.body).to.deep.equal(
        [{'country': 'France', 'year': 2006, 'emission': '10.0', 'wildlife': '23',
          'animalName': 'Whale'},
        {'country': 'Canada', 'year': 1990, 'emission': '15.675', 'wildlife': '3',
          'animalName': 'Hamster'},
        {'country': 'Brazil', 'year': 2015, 'emission': '18.432', 'wildlife': '107',
          'animalName': 'Dog'},]
      );
      expect(response.statusCode).to.equal(200);
    });

    it('should return a summary of trends as json sorted in desc order by wildlife', async() => {
      const response = await request(app).get('/api/trends/summary?type=wildlife&order=desc');
      expect(response.body).to.deep.equal(
        [{'country': 'Brazil', 'year': 2015, 'emission': '18.432', 'wildlife': '107',
          'animalName': 'Dog'},
        {'country': 'France', 'year': 2006, 'emission': '10.0', 'wildlife': '23',
          'animalName': 'Whale'},
        {'country': 'Canada', 'year': 1990, 'emission': '15.675', 'wildlife': '3',
          'animalName': 'Hamster'}]
      );
      expect(response.statusCode).to.equal(200);
    });
  });

  describe('GET /api/trends/years/:minYear/:maxYear', () => {
    it('should return all trends within min and max year', async() => {
      const response = await request(app).get('/api/trends/years/1990/2007');
      expect(response.body).to.deep.equal(
        [{'country': 'Canada', 'year': 1990, 'emission': '15.675', 'wildlife': '3',
          'animalName': 'Hamster'},
        {'country': 'France', 'year': 2006, 'emission': '10.0', 'wildlife': '23',
          'animalName': 'Whale'}]
      );
      expect(response.statusCode).to.equal(200);
    });

    it('should throw error due to invalid input', async() => {
      const response = await request(app).get('/api/trends/years/hgfghg/gffgd');
      expect(response.body).to.deep.equal({ 
        error: 'years must be between 1990 and 2016 (inclusive)' });
      expect(response.statusCode).to.equal(400);
    });
  });

  describe('GET /api/trend/species/:speciesName', () => {
    it('should return a list of data about an animal', async() => {
      const response = await request(app).get('/api/trends/species/Dog');
      expect(response.statusCode).to.equal(200);
      expect(response.body).to.deep.equal(
        [{'country': 'Brazil', 'year': 2015, 'emission': '18.432', 'wildlife': '107',
          'animalName': 'Dog'}],
      );
    });
  });
});
