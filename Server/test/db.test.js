import * as chai from 'chai';
import * as sinon from 'sinon';
import chaiAsPromised from 'chai-as-promised';
import { db } from '../db/db.js';
import { MongoClient } from 'mongodb';

const expect = chai.expect;
chai.use(chaiAsPromised);

// hardcoded values to test response only
describe('Test for the DB class', ()=>{
  let TestClientMongo;
  let TestDB;
  let TestStub;

  beforeEach(() =>{
    sinon.restore();
  });

  TestStub = {
    find: sinon.stub().returns({ toArray: sinon.stub().resolves([{ animal: 'cat' }]) }),
    distinct: sinon.stub().resolves(['AnimalA', 'AnimalB']),
    aggregate: sinon.stub().returns({ toArray: sinon.stub().resolves([{ agg: true }]) }),
    insertOne: sinon.stub().resolves({ acknowledged: true }),
    insertMany: sinon.stub().resolves({ insertedCount: 2 }),
  };

  TestDB = {
    collection: sinon.stub().returns(TestStub),
    command: sinon.stub().resolves()
  };

  TestClientMongo = {
    connect: sinon.stub().resolves(),
    db: sinon.stub().returns(TestDB),
    close: sinon.stub().resolves()
  };

  sinon.stub(MongoClient.prototype, 'connect').callsFake(TestClientMongo.connect);
  sinon.stub(MongoClient.prototype, 'db').callsFake(() => TestDB);
  sinon.stub(MongoClient.prototype, 'close').callsFake(TestClientMongo.close);

  afterEach(() => {
    sinon.restore();
  });
  
  it('should connect to database', async () => {
    await expect(db.connect('TestDB')).to.eventually.be.fulfilled;
  });
  
});
