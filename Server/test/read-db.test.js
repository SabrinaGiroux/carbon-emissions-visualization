import * as chai from 'chai';
import * as sinon from 'sinon';
import chaiAsPromised from 'chai-as-promised';
import { readDB } from '../utils/read-db.js';
import { db } from '../db/db.js';



const expect = chai.expect;
chai.use(chaiAsPromised);

describe.skip('readDB utility functions', () => {
  let stubFindData;
  // eslint-disable-next-line no-unused-vars
  let stubDistinct;
  // eslint-disable-next-line no-unused-vars
  let stubAggregateData;
  let stubSetCollection;

  beforeEach(() => {
    sinon.restore();

    stubFindData = sinon.stub(db, 'findData');
    stubDistinct = sinon.stub(db, 'distinct');
    stubAggregateData = sinon.stub(db, 'aggregateData');
    stubSetCollection = sinon.stub(db, 'setCollection').resolves();


  });

  afterEach(() => {
    sinon.restore();
  });

  it('getEmissionsByCountry should return valid row', async () => {
    const mockData = [{ country: 'canada', totalEmission: 50 }];
    stubFindData.resolves(mockData);
    const result = await readDB.getEmissionsByCountry('canada');
    expect(stubSetCollection.calledWith('emissions')).to.be.true;
    expect(result).to.deep.equal(mockData);
  });

});
