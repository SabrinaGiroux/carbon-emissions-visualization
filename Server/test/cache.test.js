import * as chai from 'chai';
import * as sinon from 'sinon';
import chaiAsPromised from 'chai-as-promised';
import request from 'supertest';
import * as cache from '../utils/cache.js';

const expect = chai.expect;
chai.use(chaiAsPromised);

import { readDB } from '../utils/read-db.js';
import app from '../app.js';

// https://jestjs.io/docs/timer-mocks
describe('Cache', () => {
    let timer;
    beforeEach(() => {
        timer = sinon.useFakeTimers();
        cache.clearCache();
    });

    afterEach(() => {
        timer.restore();
        sinon.restore();
    });

    // Test valid data
    it('should store and retrieve a value in the db', () => {
        cache.set('Mahek Patel', 'Computer Science', 5000);
        const value = cache.get('Mahek Patel');
        expect(value).to.equal('Computer Science');
    });

    // Test invalid data
    it('should return null when the key does not exist', () => {
        cache.set('Mahek Patel', 'Computer Science', 5000);
        const value = cache.get('Mahek');
        expect(value).to.be.null;
    });

    it('should expire after 5 seconds', () => {
        cache.set('Mahek Patel', 'Computer Science', 5000);
        timer.tick(5000);
        const value = cache.get('Mahek Patel');
        expect(value).to.be.null;
    })
})