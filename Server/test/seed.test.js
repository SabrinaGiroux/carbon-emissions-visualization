import * as chai from 'chai';
import * as sinon from 'sinon';
import chaiAsPromised from 'chai-as-promised';
import request from 'supertest';
import fs from 'node:fs/promises';
import app from '../app.js';

const expect = chai.expect;
chai.use(chaiAsPromised);

import { processCSV } from '../utils/fileloader.js';
import { db } from '../db/db.js';
import { populateTheDataStore, myHelper } from '../utils/seed.js';

describe('Filter Data', () => {
  // Stub fileloader
  beforeEach(() => {
    const fileReadStub = sinon.stub(fs, 'readFile');
    fileReadStub.
      withArgs('Server/data/gbif_endangered_wildlife.csv').
      resolves('species\tyear\tcountry\tdecimalLongitude\tdecimalLatitude\nbear\t 2011\t canada\t-47\t 64');
  });

  afterEach(() => {
    sinon.restore();
  }); 

  it('Should filter the array of endangered animals from the file loader', async() => {
    const response = await myHelper.filterEndangeredSpeciesData();
    expect(response).to.deep.equal(
      [{ 
        'speciesName': 'bear', 
        'year': '2011', 
        'longitude': '-47', 
        'latitude': '64' 
      }]
    );
  });
});

describe('Populate the DB', () => {
  let databaseConnectStub = '';
  let databaseCloseStub = '';

  beforeEach(() => {
    const fileReadStub = sinon.stub(fs, 'readFile');
    fileReadStub.
      withArgs('Server/data/CO2emissionsbysector(CAIT, 2020).csv').
      resolves('year, country, Total including LUCF (per capita)\n2011, canada, 64');
    fileReadStub.
      withArgs('Server/data/gbif_endangered_wildlife.csv').
      resolves('species\tyear\tcountry\tdecimalLongitude\tdecimalLatitude\nbear\t 2011\t canada\t-47\t 64');
        
    const filterAnimalDataStub = sinon.stub(myHelper, 'filterCarbonEmissionData');
    filterAnimalDataStub.
      resolves(
        [{ 
          'country': 'Canada', 
          'year': '2011', 
          'totalEmission': '64' 
        },
        { 
          'country': 'Canada', 
          'year': '2011', 
          'totalEmission': '64'
        }]
      );

    const filterEmissionDataStub = sinon.stub(myHelper, 'filterEndangeredSpeciesData');
    filterEmissionDataStub.
      resolves(
        [{ 
          'speciesName': 'bear', 
          'year': '2011', 
          'longitude': '-47', 
          'latitude': '64' 
        },
        { 
          'speciesName': 'bear', 
          'year': '2011', 
          'longitude': '-47', 
          'latitude': '64' 
        }]
      );
        
    databaseConnectStub = sinon.stub(db, 'connect');
    databaseConnectStub.resolves();

    const databaseSetCollectionStub = sinon.stub(db, 'setCollection');
    databaseSetCollectionStub
        .withArgs('endangered_animals')
        .resolves('endangered_animals');
    databaseSetCollectionStub
        .withArgs('emissions')
        .resolves('emissions');

    databaseCloseStub = sinon.stub(db, 'close');
    databaseCloseStub.resolves();

    const exitStub = sinon.stub(process, 'exit');
    exitStub.resolves();
  });

  afterEach(() => {
    sinon.restore();
  });

  it('Should connect to the db once', async() => {
    await myHelper.populateTheDataStore(); 
    expect(databaseConnectStub.callCount).to.equal(1);
  })

  it('Should populate the endangered animal collection', async() => {
    const databaseCreateManySpy = sinon.stub(db, 'createMany');
    await myHelper.populateTheDataStore();        
    expect(databaseCreateManySpy.callCount).to.equal(2);
  });

  it('Should close the db at the end', async() => {
    await myHelper.populateTheDataStore(); 
    expect(databaseCloseStub.callCount).to.equal(1);
  })

});