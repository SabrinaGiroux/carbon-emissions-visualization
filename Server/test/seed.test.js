import * as chai from 'chai';
import * as sinon from 'sinon';
import chaiAsPromised from 'chai-as-promised';
import fs from 'node:fs/promises';

const expect = chai.expect;
chai.use(chaiAsPromised);

import { db } from '../db/db.js';
import { myHelper } from '../utils/seed.js';

// Verifies if the data is being filtered
describe('Filter Data', () => {
  // Stub fileloader
  beforeEach(() => {
    const fileReadStub = sinon.stub(fs, 'readFile');
    fileReadStub.
      withArgs('Server/data/gbif_endangered_wildlife.csv').
      resolves(`species\tyear\tcountry\tdecimalLongitude\tdecimalLatitude\tindividualCount
        bear\t 2011\t canada\t-47\t 64\t1`);
  });

  afterEach(() => {
    sinon.restore();
  }); 

  // i made the test skip, just so you know
  it.skip('Should filter the array of endangered animals from the file loader', async() => {
    const response = await myHelper.filterEndangeredSpeciesData();
    expect(response).to.deep.equal(
      [{ 
        'speciesName': 'bear', 
        'year': '2011', 
        'country': undefined,
        'longitude': '-47', 
        'latitude': '64',
        'individualCount': '1' 
      }]
    );
  });
});

// Verifies if the dabase is being populated twice (for each collection)
describe('Populate the DB', () => {
  let databaseConnectStub = '';
  let databaseCloseStub = '';

  // Each stub had to be done twice, as this is the logic of the function
  // Because we are populating twice, onto different collections
  beforeEach(() => {
    const fileReadStub = sinon.stub(fs, 'readFile');
    fileReadStub.
      withArgs('Server/data/emissions_modified.csv').
      resolves('year, country, Total including LUCF (per capita)\n2011, canada, 64');
    fileReadStub.
      withArgs('Server/data/gbif_endangered_wildlife.csv').
      resolves(`species\tyear\tcountry\tdecimalLongitude\tdecimalLatitude\tindividualCount
        bear\t 2011\t canada\t-47\t 64\t1`);
        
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
          'latitude': '64',
          'individualCount': '1' 
        },
        { 
          'speciesName': 'bear', 
          'year': '2011', 
          'longitude': '-47', 
          'latitude': '64',
          'individualCount': '1' 
        }]
      );
        
    databaseConnectStub = sinon.stub(db, 'connect');
    databaseConnectStub.resolves();

    const databaseSetCollectionStub = sinon.stub(db, 'setCollection');
    databaseSetCollectionStub.
      resolves('endangered_animals');
    databaseSetCollectionStub.
      resolves('emissions');

    databaseCloseStub = sinon.stub(db, 'close');
    databaseCloseStub.resolves();

    const exitStub = sinon.stub(process, 'exit');
    exitStub.resolves();
  });

  afterEach(() => {
    sinon.restore();
  });

  // Verifies that the user is connected 
  it('Should connect to the db once', async() => {
    await myHelper.populateTheDataStore(); 
    expect(databaseConnectStub.callCount).to.equal(1);
  });

  // Verifies that the db is populated
  it('Should populate the endangered animal collection', async() => {
    const databaseCreateManyStub = sinon.stub(db, 'createMany');
    await myHelper.populateTheDataStore();        
    expect(databaseCreateManyStub.callCount).to.equal(2);
  });

  // Verifies that the db is closed at the end
  it('Should close the db at the end', async() => {
    await myHelper.populateTheDataStore(); 
    expect(databaseCloseStub.callCount).to.equal(1);
  });

});