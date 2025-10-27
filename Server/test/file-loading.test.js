import * as chai from 'chai';
const expect = chai.expect;
import * as sinon from 'sinon';
import fs from 'node:fs/promises';
import chaiAsPromised from 'chai-as-promised';
chai.use(chaiAsPromised);


import { processCSV } from '../utils/fileloader.js';


describe('File Loading', () => {
  
  beforeEach(() => {
    // Stub the readFile method of fs
 
    const fileReadStub = sinon.stub(fs, 'readFile');

    // used sinon docs to find resolves, exception, and withArgs methods:
    // https://sinonjs.org/releases/latest/stubs/

    fileReadStub.
      withArgs('data/mock.csv').
      resolves('animal,year,country,longitude,latitude,author\nbear, 2011, canada,-47, 64,sabrina');

    fileReadStub.
      withArgs('data/mock.txt').
      resolves('this is a normal text with no data');

    fileReadStub.
      withArgs('mock.cst').
      throws();
  });

  afterEach(() => {
    sinon.restore();
  });

  it('should return an array of js objects when valid path is input', async() => {
    const objArray = await processCSV('data/mock.csv');
    
    expect(objArray[1]).to.deep.equal(
      { animal: 'bear', year: '2011', country: 'canada', 
        longitude: '-47', latitude: '64', author:'sabrina' },
  
    );
  });

  it('should throw exception since data is not properly formatted', async () => {
    // Used this to figure out how to intercept errors:
    // https://stackoverflow.com/questions/49970551/
    // test-async-function-to-throw-with-mocha
    await expect(processCSV('data/mock.txt')).to.be.
      rejectedWith('Data was not properly formatted as a csv file!');
  });

  it('should throw exception since path does not exist', async () => {
    await expect(processCSV('mock.cst')).to.be.rejectedWith();
  });
  
});
