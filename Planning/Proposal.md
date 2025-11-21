# Climates and Effects

## Data

https://github.com/owid/owid-datasets/tree/master/datasets/CO2%20emissions%20by%20sector%20(CAIT%2C%202020)

A dataset showing the amount of CO2 emissions per sector from 1990 to 2016. Includes the country, year, emissions produced by each sector, total emissions, emission produced divided by population. It has about 5266 entries.

We are interested in the country, year and total emissions column of our dataset.

Source attribution:
Datas comes from Climate Watch which has Creative Commons CC BY 4.0 license and Our World in Data which also has a Creative Commons license 

--------------------------------------------------

(entire site: https://www.gbif.org/)

https://doi.org/10.15468/dl.k9psyy 

A website for collecting data on observations of animals in the wild. By filtering that the animals observed must be mammals, and that they should either be critically endangered, extinct in the wild, or extinct, and that observations should be between 1990 and 2016, the dataset returns 9063 occurrences.

Includes scientific name of animal, location details (countryCode, locality, stateProvince, latitude and longitude), date of event (day, month, year) and more, all formatted in CSV.

Here we are interested in the locations, the animal and its status (endangerment).

Source attribution: 
GBIF.org (06 October 2025) GBIF Occurrence Download https://doi.org/10.15468/dl.k9psyy

Free licence (Open source)

Link to the Choose Data issue: https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamhoangmaheksabrina/520-project-patel-nguyen-giroux/-/issues/1#note_2802763455

### API

The app will has three endpoints for the user to get data in a json format.
***To get the most updated version, go to the swagger route: /docs***

1. **GET api/emissions**
    - Returns a list of emissions 
    - Can have query strings as options, such as country or year

`http://webproject/api/emissions`

```
{
    ["country": "CA", "year":"2002", "total_emissions": 510000]
}
```
1. **GET api/wildlife-occurences**
    - Returns a list of wildlife per country
    - Can have query strings as options, such as country,year, species name, location

`http://webproject/api/wildlife-occurences`

```
{
    ["species_name": "Cricetus cricetus", "year":"2002", "latitute": 29.434, "longitude": 56.405]
}
```

3. **GET api/trends**
    - Returns values showing insights we've gathered from the data
        - For change, positive number signifies an increase and negative number signifies a decrease
    - Can have query strings as options, such as country or year

`http://webproject/api/trends`

```
{
    ["country": "DE", "year":"1997", "emissions_change": 12.5, "wildlife_change": -9.6]
}
```

## Visualizations

The goal of our project is to see if the CO2 emissions is the major cause for animal extinction around the world. From our map, user will be able to see the countries that were documented, and with the globe, user will be able to see the endangered animals document per year. Charts will display a trend between carbon emission and recorded endangered animals.

We wish to inform the user of the danger of pollution, climate changes and the impact it will have not just to us, but to animals that contributes to nature.

Our story will focus on this topic and will attempt to give answers to the following questions:

- Is there a correlation between carbon emissions and wildlife populations?
- How have wildlife populations / carbon emissions changed from 1990 to 2016?
- What regions have the highest emissions? The highest noted observations?
- Do countries with increasing emissions see a faster decline in observations of endangered animals?

## Views
The below view gives a introduction to our project above the fold with the total amount of carbon emissions produced all around the world. 

![alt text](../image-4.png)

In the fold, we will have our map that displays the recorded countries in our dataset. The first paragraph introduces the rise of carbon emission and relates it to the interactive map. The map allows you to select a country, which will dynamically display a chart. The chart reflects the country's carbon emission throughout the year 1990 and 2016 and the total endangered animals recorded in that country.

![alt text](../image-5.png)

For the second paragraph introduces the theory of endangered species, with a interactive globe. Selecting a drop down on the globe will display markers of different records of endangered species all around the world.
- We will show the population change throughout the year for all animals observed in that country
- We will show the amount of emissions per year for that country

![alt text](image-6.png)

![alt text](image-7.png)

## Functionality

- Similar to some maps we have seen to far, user will be able to drag with their mouse to move to somewhere else on the map.

- Clickable button that allow user to adjust the year of the Globe

- Clickable points on the Globe/Map that display to user the trends in emission and animals

## Features and Priorities

**Summary of Features:**

- A map which will allow us to choose the representation of each year.
- The map has both, the level of C02 emission, colored by its level and clickable points on the map signifying an animal.
- Website contains charts and explanation of our datasets and what it means for the environment and its impacts on us
- screen is scalable by the user's device screen

----
**Priorities:**

| Feature | Priority | Description |
|---|---|---|
| Map Visualization | High | A map to view emissions and wildlife occurences |
| Search and Filtering | High | Two ways to choose aspects / navigate for the visualization |
| Details Pane | High | Map is interactive and markers/boundaries can be clicked on to see details|
| Immersive scrolling | Medium | Data displayed changes as the user scrolls|
| Summary charts | Medium | Charts for each country showing emissions / wildlife trends |
| Improved UX | Low | Improve user experience by adding other libraries + more styling|


## Dependencies

We plan to use the following dependencies in our project:

Frontend:
- React
- Leaflet

Backend:
- Express 
- NodeJS
- MongoDB