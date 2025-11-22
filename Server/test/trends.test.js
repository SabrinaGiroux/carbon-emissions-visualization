import * as chai from 'chai';
const expect = chai.expect;
import app from '../app.js';
import request from 'supertest';
import { queryDBData } from '../utils/cache-db.js';
import sinon from 'sinon';

describe('Trends Route Testing', () => {


  afterEach(() => {
    sinon.restore();
  });

  describe('GET /api/trends/', () => {
    it('should return all trends in the db', async() => {
      sinon.stub(queryDBData, 'getTrendsData').resolves([
        {'country': 'Canada', 'year': 1990, 'emission': '15.675', 'wildlife': '3',
          'animalName': 'Hamster'},
        {'country': 'France', 'year': 2006, 'emission': '10.0', 'wildlife': '23',
          'animalName': 'Whale'},
        {'country': 'Brazil', 'year': 2015, 'emission': '18.432', 'wildlife': '107',
          'animalName': 'Dog'},
      ]);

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

      sinon.stub(queryDBData, 'getTrendsData').resolves(
        {'country': 'Canada', 'year': 1990, 'emission': '15.675', 'wildlife': '3',
          'animalName': 'Hamster'});

      const response = await request(app).get('/api/trends?country=Canada');
      expect(response.body).to.deep.equal(
        {'country': 'Canada', 'year': 1990, 'emission': '15.675', 'wildlife': '3',
          'animalName': 'Hamster'});
        
      expect(response.statusCode).to.equal(200);
      
    });
    it('should return empty array since country does not exist', async ()=>{

      sinon.stub(queryDBData, 'getTrendsData').resolves([]);

      const response = await request(app).get('/api/trends?country=Canada');
      expect(response.body).to.deep.equal([]);
        
      expect(response.statusCode).to.equal(200);
      
    });
  });

  describe('GET /api/trends?species=', ()=> {
    it('should return all trends with animal name dog', async () => {

      sinon.stub(queryDBData, 'getTrendsData').resolves(
        {'country': 'Brazil', 'year': 2015, 'emission': '18.432', 'wildlife': '107',
          'animalName': 'Dog'});

      const response = await request(app).get('/api/trends?species=dog');
      expect(response.body).to.deep.equal(
        {'country': 'Brazil', 'year': 2015, 'emission': '18.432', 'wildlife': '107',
          'animalName': 'Dog'});
        
      expect(response.statusCode).to.equal(200);
      
    });
  });
});