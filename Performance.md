# Performance of 520-Web-Project-Hoang-Patel-Giroux

## Introduction and Methodology

<!-- Briefly state how you gathered data about app performance, and in what environment 
(which browsers, what browser versions, what kind of device, OS,
width and height of viewport as reported in the console with `window.screen`) -->

To gather data about performance, we each used different devices. 

## Baseline Performance

<!-- Summarize initial results for each tool that you used. Did the tools
detect all the performance issues you see as a user? -->

React Profiler:
 - used to see when components are rendering and why
 - initially, MapEmissions was re-rendering each time it's parent did


Lighthouse Performance


Network Tab:
- used to see file load times and sizes

## Summary of Changes 

### Change 1: Compression

Lead: **Hoang**
Link: https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamhoangmaheksabrina/520-project-patel-nguyen-giroux/-/blame/38a08bceebfb7ac6e8accfb80d985ac4aa096a2e/Server/app.js?page=1 

Link (image proof): https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamhoangmaheksabrina/520-project-patel-nguyen-giroux/-/merge_requests/66 

</br>
As seen by the images in the link above, the compression really imporved our performance. Before we added compression, we could see that there were big files that took a lot of time loading on our browser because of the sheer size of it. After adding compression, we could see a huge improvement in loading time. Noticeably, from the link above, the load time improved from 920ms to 345ms.


### Change 2: Browser Caching

Lead: **Sabrina**
Link: <!-- gitlab url to specific lines of code -->


### Change 3: Memoize

Lead: **Hoang**
Link: https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamhoangmaheksabrina/520-project-patel-nguyen-giroux/-/blame/staging/Client/src/Components/MapEmission.jsx?ref_type=heads#L23 at line 23 and 57

Link (image proof): https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamhoangmaheksabrina/520-project-patel-nguyen-giroux/-/merge_requests/68

I didn't notice much change. I switched to the staging branch and then my branch and then compared the improvement to see that not much has changed. Performance was still at 54. The only difference according to the screenshots was that the "Avoid enormous network payloads" was 0,005 KiB lighter. We decided that since memoize was increasing our performance by that much, we didn't do it to other files other than CountryEmissionAnimalChart.jsx and MapEmission.jsx.

### Change 4: Resource Loading
I didn't notice much of a difference when preloading the image. However, adding lazy loading to certain components noticeably improved our Lighthouse report. This makes sense because lazy loading only load elements until they’re needed, which reduces the initial page payload and improves metrics.

Lead: **Mahek**
Link:
- Image loading: https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamhoangmaheksabrina/520-project-patel-nguyen-giroux/-/blame/staging/Client/index.html?ref_type=heads#L7
- Suspense: 
    - https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamhoangmaheksabrina/520-project-patel-nguyen-giroux/-/blame/staging/Client/src/Components/GlobeMarkers.jsx?ref_type=heads#L2
    - https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamhoangmaheksabrina/520-project-patel-nguyen-giroux/-/blame/staging/Client/src/Components/MapEmission.jsx?ref_type=heads#L5 at line 10 and 33


### Change 5: Minify

Lead: **Sabrina**
Link: <!-- gitlab url to specific lines of code -->

### Change 6: Server Side Caching
There wasn't much of a difference when caching from the server side on the client itself. However, when running on port 3000, I observed a significant difference: the first fetch was relatively slow, but following fetches were much faster. This happened because the application was able to read from the server-side cache rather than querying the database again. 

Lead: **Mahek**
Link:
- Caching to the DB: https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamhoangmaheksabrina/520-project-patel-nguyen-giroux/-/blob/staging/Server/utils/cache-db.js?ref_type=heads
- Cache object: https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamhoangmaheksabrina/520-project-patel-nguyen-giroux/-/blob/staging/Server/utils/cache.js?ref_type=heads


## Conclusion



Overall, caching had the greatest impact, both server-side and browser-side. Currently on the Render deployment our Lighthouse Performance score is 84. Before we had a score of 57, so seeing that now is a huge improvement. From this experience, we learned:

- **Not all tools improve performance as well**
