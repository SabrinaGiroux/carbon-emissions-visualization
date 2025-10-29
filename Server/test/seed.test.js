import * as chai from 'chai';
import * as sinon from 'sinon';
import chaiAsPromised from 'chai-as-promised';
import request from 'supertest';
import fs from 'node:fs/promises';

const expect = chai.expect;
chai.use(chaiAsPromised);

import { processCSV } from '../utils/fileloader.js';
import { db } from '../db/db.js';
import { filterCarbonEmissionData, populateTheDataStore, myHelper } from '../utils/seed.js'

describe('Filter Data', () => {
  // Stub fileloader
  beforeEach(() => {
    const fileReadStub = sinon.stub(fs, 'readFile');
    fileReadStub.
      withArgs('data/mock.csv').
      resolves('species,year,country,decimalLongitude,decimalLatitude\nbear, 2011, canada,-47, 64');
  });

  afterEach(() => {
    sinon.restore();
  }); 

  it('Should filter the array of endangered animals from the file loader', async() => {
    const response = await myHelper.filterEndangeredSpeciesData();
    expect(response).to.deep.equal(
        { speciesName: 'bear', 
                year: '2011', 
                country: 'canada', 
                longitude: '-47', 
                latitude: '64' 
        }
    );
  });
});

describe('Populate the DB', () => {
    beforeEach(() => {
        const fileReadStub = sinon.stub(fs, 'readFile');
        fileReadStub.
        withArgs('data/mock.csv').
        resolves('species,year,country,decimalLongitude,decimalLatitude\nbear, 2011, canada,-47, 64');
        
        const filterEndangeredSpeciesDataStub = sinon.stub(myHelper, 'filterEndangeredSpeciesData');
        filterEndangeredSpeciesDataStub.
            resolves({ speciesName: 'bear', year: '2011', country: 'canada', 
            longitude: '-47', latitude: '64' });
        
        // const databaseConnectStub = sinon(db, 'connect');
        // databaseConnectStub.resolves();
        // const databaseSetCollectionStub = sinon(db, 'setCollection');
        // databaseSetCollectionStub.resolves();
        // const databaseCreateManyStub = sinon(db, 'createMany');
        // databaseCreateManyStub.resolves();
        // const databaseCloseStub = sinon(db, 'close');
        // databaseCloseStub.resolves();
    });

    afterEach(() => {
        sinon.restore();
    });

    if('Should populate the endangered animal collectio', async() => {

    });
});