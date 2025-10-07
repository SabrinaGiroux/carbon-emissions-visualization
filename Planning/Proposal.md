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

### API

## Visualizations

The goal of our project is to see if the CO2 emissions is the major cause for animal extinction around the world. From our map, user will be able to see the production of CO2 per year and per country as well as the status of classified critically endangered, extinct in the wild or extinct animals during those periods. 

We wish to inform the user of the danger of pollution, climate changes and the impact it will have not just to us, but to animals too whom contributes to nature.

## Views
![A picture of the wireframe](wireframe.png)

![Page 1](page1.png)

![Page 2](page2.png)


## Functionality

- Similar to some maps we have seen to far, user wil be able to drag with their mouse to move to somewhere else on the map.

- Clickable button that allow user to adjust the year of the map

- Clickable points on the map that display to user brief informations about animals as well as their current status

- Top navigation to go to various indexes of our website



## Features and Priorities

- A map which will allow us to choose the representation of each year.

- The map has both, the level of C02 emission, colored by its level and clickable points on the map signifying an animal.

- Website contains charts and explanation of our datasets and what it means for the environment and its impacts on us

- screen is scalable by the user's device screen


## Dependencies