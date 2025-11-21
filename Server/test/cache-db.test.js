import * as chai from 'chai';
import * as sinon from 'sinon';
import chaiAsPromised from 'chai-as-promised';
import * as cache from '../utils/cache.js';

import { getDBData, getDistinctDBData } from '../utils/cache-db.js';
import { readDB } from '../utils/read-db.js';

const expect = chai.expect;
chai.use(chaiAsPromised);


describe('Cache-DB Tests', () => {


  // Tests for getDBData
  describe('getDBData: ', ()=> {
    beforeEach(() => {
      cache.clearCache();
      const dbStub = sinon.stub(readDB, 'readDataset');
      dbStub.resolves([
        {'data': 'value', 'program': 'computer science'}
      ]);
    });

    afterEach(() => {
      sinon.restore();
    });

    it('should retrieve from the db and not cache', async () => {
      const value = await getDBData('dataset', {});
      expect(value[0]).to.deep.equal({'data': 'value', 'program': 'computer science'});
    });

    it('should retrieve from the cache and not the db', async () => {
      cache.set('collection:{}', 'Data...');
      const value = await getDBData('collection', {});
      expect(value).to.equal('Data...');
    });
  });

  //Tests for getDistinctDBData
  describe('getDistinctDBData: ', ()=> {
    beforeEach(() => {
      cache.clearCache();
      const dbStub = sinon.stub(readDB, 'readDistinctDataset');
      dbStub.resolves([
        {'school': 'dawson', 'program': 'arts'}
      ]);
    });

    afterEach(() => {
      sinon.restore();
    });

    it('should retrieve distinct value from the db and not cache', async () => {
      expect(cache.get('dataset:{}:program')).to.be.null;

      const value = await getDistinctDBData('dataset', 'program', {});

      expect(value[0]).to.deep.equal( {'school': 'dawson', 'program': 'arts'});
    });

    it('should retrieve distinct value from the cache and not the db', async () => {
      cache.set('data:{}:field', 'This is my data!');
      const value = await getDistinctDBData('data', 'field', {});
      expect(value).to.equal('This is my data!');
    });
  });





});