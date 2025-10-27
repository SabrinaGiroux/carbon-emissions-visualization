import * as chai from 'chai';
const expect = chai.expect;
import * as sinon from 'sinon';
import fs from 'node:fs/promises';

import { processCSV } from "../utils/fileloader.js"


describe("File Loading", () => {
  
  beforeEach(() => {
    // Stub the readFile method of fs
 
    const fileReadStub = sinon.stub(fs, 'readFile');

    // used sinon docs to find resolves, exception, and withArgs methods:
    // https://sinonjs.org/releases/latest/stubs/

    fileReadStub
      .withArgs('data/mock.csv')
      .resolves('animal, year, country, longitude, latitude, author\nbear, 2011, canada, -47, 64, sabrina')

    fileReadStub
      .withArgs('data/mock.txt')
      .throws()
  });

  afterEach(() => {
    sinon.restore();
  });

  it('should return an array of js objects when valid path is input', async() => {
    const objArray = await processCSV("data/mock.csv");
    
    expect(objArray[1]).to.deep.equal(
      { animal: "bear", year: "2011", country: "canada", longitude: "-47",latitude: "64", author:"sabrina" },
  
    )
  });
  
});
