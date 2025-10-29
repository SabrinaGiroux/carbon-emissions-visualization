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
        
    const databaseConnectStub = sinon.stub(db, 'connect');
    databaseConnectStub.resolves();

    const databaseSetCollectionStub = sinon.stub(db, 'setCollection');
    databaseSetCollectionStub
        .withArgs('endangered_animals')
        .resolves('endangered_animals');
    databaseSetCollectionStub
        .withArgs('emissions')
        .resolves('emissions');

    const databaseCloseStub = sinon.stub(db, 'close');
    databaseCloseStub.resolves();

    const exitStub = sinon.stub(process, 'exit');
    exitStub.resolves();
  });

  afterEach(() => {
    sinon.restore();
  });

  it('Should populate the endangered animal collectio', async() => {
    const databaseCreateManySpy = sinon.spy(db, 'createMany');
    await myHelper.populateTheDataStore();

    // databaseCreateManyStub.resolves(
    //     [
    //         {
    //         '_id': '68ff87c6bfce5041bb9a564f',
    //         'speciesName': 'Cricetus cricetus',
    //         'year': '2016',
    //         'longitude': '17.08332',
    //         'latitude': '47.91543'
    //         },
    //         {
    //         '_id': '68ff87c6bfce5041bb9a5650',
    //         'speciesName': 'Gymnobelideus leadbeateri',
    //         'year': '2015',
    //         'longitude': '146.11766',
    //         'latitude': '-37.68009'
    //         }
    //     ]
    // );
        
    expect(databaseCreateManySpy.callCount).to.equal(2);
  });
});