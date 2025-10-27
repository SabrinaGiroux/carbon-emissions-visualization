import * as chai from 'chai';
const expect = chai.expect;
import chaiAsPromised from 'chai-as-promised';
chai.use(chaiAsPromised);
import * as sinon from 'sinon';

import { processCSV } from "../utils/fileloader.js"


describe("File Loading", () => {

  beforeEach(() => {
    // Stub the readFile method of fs
 
    fileReadStub.returns(```animal, year, country, longitude, latitude, author
      \nbear, 2011, canada, -47, 64, sabrina
      \nbird, 2012, germany, 50, 70, sabrina```)
  });

  afterEach(() => {
    sinon.restore();
  });

  it('should return text from file as an array of js objects', () => {

    expect(processCSV("data/mock.csv")).to.eventually.equal([
      {"animal": "animal", "year": "year", "country": "country", "longitude": "latitude", "author":"author"},
    
    ])
  });

  
});
