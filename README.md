# The impact of carbon emissions on wildlife
>Mahek Patel\
>Sabrina Giroux\
>Hoang Trinh Nguyen

## Project Overview
This project consist of developing a web application visualizing the impact of carbon emissions on wildlife. We are tasked to integrate real-time data visualization and RESTful API calls.

This web application explores how and if rising carbon emissions relate to the incline in endangered animals from 1990 to 2016. It combines two large datasets, one on global C02 emissions by countries and one on endangered animal observations, to visualize the possible correlations between industrial activity and wildlife health.

The interactive interface lets users:
1. View documented countries for their carbon emission on a world map
2. View total carbon emission on a chart by selecting a marker on a map
3. View total endangered animals recorded in each country and comparing that number to the country’s carbon emissions throughout the years.
    - Data for all animals
4. View recorded endangered on a globe by selected year
5. View total selected endangered animal recorded by country and comparing that number to the country’s carbon emissions throughout the years.
    - When a user clicks on a specie on the globe, you show the number of observations by country alongside their carbon emissions
        - Data for selected animal

### User Interface
The first paragraph introduces the rise of carbon emission and relates it to the interactive map. The map allows you to select a country, which will dynamically display a chart.

![alt text](image-4.png)

The chart reflects the country's carbon emission throughout the year 1990 and 2016 and the total endangered animals recorded in that country.

![alt text](image-5.png)

The second paragraph introduces the theory of endangered species, with a interactive globe. Selecting a drop down on the globe will display markers of different records of endangered species all around the world.

![alt text](image-6.png)

With the recorded data, we will display a trend between carbon emissions and the number of individuals recorded for a species in a selected year and selected country. When a marker is selected, the system will retrieve the species name and country from that observation. The country will be used to match entries in the carbon emissions dataset, which will then display the emission values for that country across the years

![alt text](image-7.png)

### Data Sources
- Dataset 01: https://github.com/owid/owid-datasets/tree/master/datasets/CO2%20emissions%20by%20sector%20(CAIT%2C%202020)
- Dataset 02: https://www.gbif.org/
    - https://doi.org/10.15468/dl.k9psyy [URL for the downloads page]

### License and Attribution
- Dataset 01:
    - Climate Watch. 2024. Washington, DC: World Resources Institute. Available online at: https://www.climatewatchdata.org.
- Dataset 02:
    - GBIF.org (06 October 2025) GBIF Occurrence Download https://doi.org/10.15468/dl.k9psyy

## Structure
*We haven't started implementing the structure of the app - all information located under this section are based on the format of Assignment #02*

There are two main directories in the __root__:

    /
    ├── client/         # React frontend
    ├── server/         # Express backend
    ├── package.json     
    └── README.md

* `client`: Contains the React app (frontend)
* `server`: Contains the Express app
    * Handles the API requests
    * Builds the React app
* The project includes three `package.json` files
    * `package.json`: Defines the global script/dependencies
    * `client/package.json`: Defines the React dependencies
    * `server/package.json`: Defines the Express dependencies

## Setup

To install dependencies and build the React app:

```
npm run build
```

## To run the app

### Just the client

```
cd client
npm run dev     # Always listen from the server before running the application
```

### Just the server

```
cd server
node --watch api.mjs
``` 

### Client and Server

```
npm run dev
```

## Credits
- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors
- https://www.npmjs.com/package/react-globe.gl
    - https://github.com/vasturiano/react-globe.gl/blob/master/example/html-markers/index.html
- https://www.npmjs.com/package/country-list
    - https://github.com/fannarsh/country-list
- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys
- https://www.mongodb.com/docs/manual/tutorial/query-documents/?msockid=12ab0e2fd42966a92ddd1b7cd57367d6
- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
- https://stackoverflow.com/questions/20069828/how-to-convert-set-to-array
- https://www.mongodb.com/docs/manual/reference/method/db.collection.distinct/?msockid=12ab0e2fd42966a92ddd1b7cd57367d6
- https://raw.githubusercontent.com/google/dspl/master/samples/google/canonical/countries.csv
- Images 
    - https://www.dxpe.com/wp-content/uploads/2025/06/Industrial-Emissions-Control.png    