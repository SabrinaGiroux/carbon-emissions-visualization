import * as chai from 'chai';
import * as sinon from 'sinon';
import chaiAsPromised from 'chai-as-promised';
import fs from 'node:fs/promises';
import * as cache from '../utils/cache.js';

const expect = chai.expect;
chai.use(chaiAsPromised);

import { db } from '../db/db.js';
import { seed } from '../utils/seed.js';

// Verifies if the data is being filtered
describe('Filter Data', () => {
  // Stub fileloader
  beforeEach(() => {
    cache.clearCache();
    const fileReadStub = sinon.stub(fs, 'readFile');
    fileReadStub.
      withArgs('Server/data/gbif_endangered_wildlife.csv').
      resolves(`species\tyear\tcountry\tdecimalLongitude\tdecimalLatitude\tindividualCount
        bear\t 2011\t canada\t-47\t 64\t1`);
  });

  afterEach(() => {
    sinon.restore();
  }); 

  it('Should filter the array of endangered animals from the file loader', async() => {
    const response = await seed.filterEndangeredSpeciesData();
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
      resolves('year, country, Total including LUCF (per capita), country_code, latitude, longitude\
        2011, canada, 64, CAD, 1, 1');
    fileReadStub.
      withArgs('Server/data/gbif_endangered_wildlife.csv').
      resolves(`species\tyear\tcountry\tdecimalLongitude\tdecimalLatitude\tindividualCount
        bear\t 2011\t canada\t-47\t 64\t1`);
        
    const filterAnimalDataStub = sinon.stub(seed, 'filterCarbonEmissionData');
    filterAnimalDataStub.
      resolves(
        [{ 
          'country': 'Canada', 
          'year': '2011', 
          'totalEmission': '64',
          'code': 'CAD',
          'lat' : 1,
          'lng': 1
        },
        { 
          'country': 'Canada', 
          'year': '2011', 
          'totalEmission': '64',
          'code': 'CAD',
          'lat' : 1,
          'lng': 1
        }]
      );

    const filterEmissionDataStub = sinon.stub(seed, 'filterEndangeredSpeciesData');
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
    await seed.populateTheDataStore(); 
    expect(databaseConnectStub.callCount).to.equal(1);
  });

  // Verifies that the db is populated
  it('Should populate the db collections', async() => {
    const databaseCreateManyStub = sinon.stub(db, 'createMany');
    await seed.populateTheDataStore();        
    expect(databaseCreateManyStub.callCount).to.equal(2);
  });

  // Verifies that the db is closed at the end
  it('Should close the db at the end', async() => {
    await seed.populateTheDataStore(); 
    expect(databaseCloseStub.callCount).to.equal(1);
  });

});