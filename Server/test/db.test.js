// import * as chai from 'chai';
// import * as sinon from 'sinon';
// import chaiAsPromised from 'chai-as-promised';
// import { db } from '../db/db.js';
// import { MongoClient } from 'mongodb';

// const expect = chai.expect;
// chai.use(chaiAsPromised);

// // hardcoded values to test response only
// describe('Test for the DB class', ()=>{
//   let TestClientMongo;
//   let TestDB;
//   let TestStub;

//   beforeEach(async() =>{
//     sinon.restore();
  
    
//     TestStub = {
//       find: sinon.stub().returns({ toArray: sinon.stub().resolves([{ animal: 'cat' }]) }),
//       distinct: sinon.stub().resolves(['AnimalA', 'AnimalB']),
//       aggregate: sinon.stub().returns({ toArray: sinon.stub().resolves([{ agg: true }]) }),
//       insertOne: sinon.stub().resolves({ acknowledged: true }),
//       insertMany: sinon.stub().resolves({ insertedCount: 2 }),
//     };

//     TestDB = {
//       collection: sinon.stub().returns(TestStub),
//       command: sinon.stub().resolves()
//     };

//     TestClientMongo = {
//       connect: sinon.stub().resolves(),
//       db: sinon.stub().returns(TestDB),
//       close: sinon.stub().resolves()
//     };

//     sinon.stub(MongoClient.prototype, 'connect').callsFake(TestClientMongo.connect);
//     sinon.stub(MongoClient.prototype, 'db').callsFake(() => TestDB);
//     sinon.stub(MongoClient.prototype, 'close').callsFake(TestClientMongo.close);

//     await db.connect('TestDB');
//   });

//   afterEach(() => {
//     sinon.restore();
//   });
  
//   it('should connect to database', async () => {
//     expect(TestClientMongo.connect.calledOnce).to.be.true;
//   });

//   it('should get all documents', async () => {
//     await db.setCollection('TestDB');
//     const result = await db.readAll();
//     expect(result).to.deep.equal([{ animal: 'cat' }]);
//   });

//   it('should return distinct values', async () => {
//     await db.setCollection('TestDB');
//     const result = await db.distinct('animal');
//     expect(result).to.deep.equal(['AnimalA', 'AnimalB']);
//   });

//   it('should aggregate values', async () => {
//     await db.setCollection('TestDB');
//     const result = await db.aggregateData([{ $match: {} }]);
//     expect(result).to.deep.equal([{ agg: true }]);
//   });

//   it('should insert one value', async () => {
//     await db.setCollection('TestDB');
//     const result = await db.create({ animal: 'dog' });
//     expect(result).to.deep.equal({ acknowledged: true });
//   });

//   it('should insert many values', async () => {
//     await db.setCollection('TestDB');
//     const result = await db.createMany([{ a: 1 }, { a: 2 }]);
//     expect(result).to.deep.equal({ insertedCount: 2 });
//   });


//   it('should find data by filter', async () => {
//     await db.setCollection('TestDB');
//     const result = await db.findData({ animal: 'cat' });
//     expect(result).to.deep.equal([{ animal: 'cat' }]);
//   });

//   it('should close the database connection', async () => {
//     await db.close();
//     expect(TestClientMongo.close.calledOnce).to.be.true;
//   });

// });
